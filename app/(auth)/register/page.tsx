'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { slugify } from '@/lib/utils';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    workspaceName: '',
    workspaceSlug: '',
    industry: '',
    teamSize: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'workspaceName' && !prev.workspaceSlug
        ? { workspaceSlug: slugify(value) }
        : {}),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          workspaceName: form.workspaceName,
          workspaceSlug: form.workspaceSlug,
          industry: form.industry,
          teamSize: form.teamSize,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');

      router.push('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg py-12">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-[length:32px_32px] opacity-[0.03]" />
      
      <div className="relative w-full max-w-lg p-8">
        <div className="text-center mb-8">
          <span className="font-mono text-3xl font-bold text-brand-500">
            JAY
          </span>
          <span className="ml-2 text-3xl font-semibold text-white">
            CRM
          </span>
          <p className="mt-2 text-surface-400">
            Create your workspace
          </p>
        </div>

        <div className="rounded-md border border-dark-border bg-dark-surface p-6 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded bg-danger-light px-3 py-2 text-sm text-danger">
                {error}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-300 mb-1">
                  Your Name
                </label>
                <Input
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="John Doe"
                  required
                  className="bg-dark-bg border-dark-border text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-300 mb-1">
                  Email
                </label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@company.com"
                  required
                  className="bg-dark-bg border-dark-border text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-300 mb-1">
                  Password
                </label>
                <Input
                  type="password"
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  placeholder="Create a password"
                  required
                  className="bg-dark-bg border-dark-border text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-300 mb-1">
                  Confirm Password
                </label>
                <Input
                  type="password"
                  value={form.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  placeholder="Confirm password"
                  required
                  className="bg-dark-bg border-dark-border text-white"
                />
              </div>
            </div>

            <div className="border-t border-dark-border pt-4">
              <h3 className="text-sm font-medium text-white mb-4">
                Workspace Details
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-300 mb-1">
                  Workspace Name
                </label>
                <Input
                  value={form.workspaceName}
                  onChange={(e) => handleChange('workspaceName', e.target.value)}
                  placeholder="Acme Corp"
                  required
                  className="bg-dark-bg border-dark-border text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-300 mb-1">
                  URL Slug
                </label>
                <Input
                  value={form.workspaceSlug}
                  onChange={(e) => handleChange('workspaceSlug', e.target.value)}
                  placeholder="acme-corp"
                  required
                  className="bg-dark-bg border-dark-border text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-300 mb-1">
                  Industry
                </label>
                <Select
                  value={form.industry}
                  onChange={(e) => handleChange('industry', e.target.value)}
                  options={[
                    { value: '', label: 'Select industry' },
                    { value: 'technology', label: 'Technology' },
                    { value: 'finance', label: 'Finance' },
                    { value: 'healthcare', label: 'Healthcare' },
                    { value: 'retail', label: 'Retail' },
                    { value: 'manufacturing', label: 'Manufacturing' },
                    { value: 'other', label: 'Other' },
                  ]}
                  required
                  className="bg-dark-bg border-dark-border text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-300 mb-1">
                  Team Size
                </label>
                <Select
                  value={form.teamSize}
                  onChange={(e) => handleChange('teamSize', e.target.value)}
                  options={[
                    { value: '', label: 'Select size' },
                    { value: '1-10', label: '1-10' },
                    { value: '11-50', label: '11-50' },
                    { value: '51-200', label: '51-200' },
                    { value: '201-500', label: '201-500' },
                    { value: '500+', label: '500+' },
                  ]}
                  required
                  className="bg-dark-bg border-dark-border text-white"
                />
              </div>
            </div>

            <Button type="submit" className="w-full" loading={loading}>
              Create workspace
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-surface-400">
          Already have an account?{' '}
          <Link href="/login" className="text-brand-400 hover:text-brand-300">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}