import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create demo user
  const passwordHash = await bcrypt.hash('demo123', 12);
  
  const user = await prisma.user.upsert({
    where: { email: 'demo@jaycrm.com' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'demo@jaycrm.com',
      passwordHash,
      role: 'USER',
    },
  });

  // Create workspace
  const workspace = await prisma.workspace.upsert({
    where: { slug: 'acme-corp' },
    update: {},
    create: {
      name: 'Acme Corp',
      slug: 'acme-corp',
      industry: 'Technology',
      plan: 'FREE',
      users: {
        create: {
          userId: user.id,
          role: 'OWNER',
        },
      },
    },
  });

  // Create pipelines
  const pipeline = await prisma.pipeline.upsert({
    where: { id: 'default-pipeline' },
    update: {},
    create: {
      id: 'default-pipeline',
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

  // Get stages
  const stages = await prisma.stage.findMany({
    where: { pipelineId: pipeline.id },
    orderBy: { order: 'asc' },
  });

  // Create companies
  const companies = [];
  const companyData = [
    { name: 'TechCorp', domain: 'techcorp.com', industry: 'Technology', size: '201-500' },
    { name: 'Acme Industries', domain: 'acme.com', industry: 'Manufacturing', size: '501-1000' },
    { name: 'GlobalTech', domain: 'globaltech.io', industry: 'Technology', size: '1001-5000' },
    { name: 'StartUp Inc', domain: 'startup.co', industry: 'Technology', size: '1-50' },
    { name: 'Enterprise Co', domain: 'enterprise.com', industry: 'Finance', size: '5000+' },
  ];

  for (const data of companyData) {
    const company = await prisma.company.create({
      data: {
        workspaceId: workspace.id,
        ...data,
        revenue: faker.number.int({ min: 100000, max: 500000000 }),
        phone: faker.phone.number(),
        email: faker.internet.email(),
        website: `https://${data.domain}`,
        type: faker.helpers.arrayElement(['PROSPECT', 'CUSTOMER']),
        ownerId: user.id,
      },
    });
    companies.push(company);
  }

  // Create contacts
  const contacts = [];
  for (let i = 0; i < 15; i++) {
    const company = faker.helpers.arrayElement(companies);
    const contact = await prisma.contact.create({
      data: {
        workspaceId: workspace.id,
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: faker.internet.email(),
        phone: faker.phone.number(),
        jobTitle: faker.person.jobTitle(),
        companyId: company.id,
        status: faker.helpers.arrayElement(['ACTIVE', 'INACTIVE']),
        score: faker.number.int({ min: 0, max: 100 }),
        ownerId: user.id,
        leadSource: faker.helpers.arrayElement(['Website', 'LinkedIn', 'Referral', 'Conference']),
      },
    });
    contacts.push(contact);
  }

  // Create deals
  const dealTitles = [
    'Enterprise Deal',
    'Annual Contract',
    'Expansion Project',
    'Pilot Program',
    'Strategic Partnership',
  ];

  for (let i = 0; i < 20; i++) {
    const stage = faker.helpers.arrayElement(stages);
    const contact = faker.helpers.arrayElement(contacts);
    const company = contact.companyId
      ? companies.find((c) => c.id === contact.companyId)
      : faker.helpers.arrayElement(companies);

    await prisma.deal.create({
      data: {
        workspaceId: workspace.id,
        title: `${company?.name || 'Company'} ${faker.helpers.arrayElement(dealTitles)}`,
        value: faker.number.int({ min: 5000, max: 250000 }),
        currency: 'USD',
        pipelineId: pipeline.id,
        stageId: stage.id,
        contactId: contact.id,
        companyId: company?.id,
        ownerId: user.id,
        expectedCloseDate: faker.date.future({ years: 1 }),
        status: stage.order === 4 ? 'WON' : 'OPEN',
        probability: stage.probability,
        priority: faker.helpers.arrayElement(['LOW', 'MEDIUM', 'HIGH']),
      },
    });
  }

  // Create activities
  const activityTypes = ['CALL', 'EMAIL', 'MEETING', 'NOTE', 'TASK'];
  for (let i = 0; i < 30; i++) {
    const type = faker.helpers.arrayElement(activityTypes);
    const contact = faker.helpers.arrayElement(contacts);

    await prisma.activity.create({
      data: {
        workspaceId: workspace.id,
        type,
        subject: faker.lorem.sentence(),
        body: faker.lorem.paragraph(),
        duration: type === 'MEETING' || type === 'CALL' ? faker.number.int({ min: 15, max: 60 }) : undefined,
        userId: user.id,
        contactId: contact.id,
        scheduledAt: faker.date.recent({ days: 90 }),
        isDone: faker.datatype.boolean(),
      },
    });
  }

  // Create tags
  const tagColors = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899'];
  const tagNames = ['VIP', 'Enterprise', 'SMB', 'Prospect', 'Hot', 'Cold'];

  for (let i = 0; i < tagNames.length; i++) {
    await prisma.tag.create({
      data: {
        workspaceId: workspace.id,
        name: tagNames[i],
        color: tagColors[i],
      },
    });
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });