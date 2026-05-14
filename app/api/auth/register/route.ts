import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password, workspaceName, workspaceSlug, industry, teamSize } = body;

    if (!email || !password || !workspaceName || !workspaceSlug) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already exists' },
        { status: 400 }
      );
    }

    const existingWorkspace = await prisma.workspace.findUnique({
      where: { slug: workspaceSlug },
    });

    if (existingWorkspace) {
      return NextResponse.json(
        { error: 'Workspace URL already taken' },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: 'USER',
      },
    });

    const workspace = await prisma.workspace.create({
      data: {
        name: workspaceName,
        slug: workspaceSlug,
        industry,
        plan: 'FREE',
        users: {
          create: {
            userId: user.id,
            role: 'OWNER',
          },
        },
      },
    });

    await prisma.pipeline.create({
      data: {
        workspaceId: workspace.id,
        name: 'Default Pipeline',
        isDefault: true,
        stages: {
          create: [
            { name: 'Lead In', order: 0, probability: 10, color: '#6B7280' },
            { name: 'Discovery', order: 1, probability: 25, color: '#8B5CF6' },
            { name: 'Proposal', order: 2, probability: 50, color: '#3B82F6' },
            { name: 'Negotiation', order: 3, probability: 75, color: '#F59E0B' },
            { name: 'Closed Won', order: 4, probability: 100, color: '#10B981' },
          ],
        },
      },
    });

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      workspace: {
        id: workspace.id,
        name: workspace.name,
        slug: workspace.slug,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}