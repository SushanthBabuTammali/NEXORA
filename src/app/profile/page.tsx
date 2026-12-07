import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/app-shell";
import { ProfileView } from "@/components/profile-view";
import { getFeed } from "@/lib/feed";

export const metadata: Metadata = { title: "Profile" };

type Props = { searchParams: Promise<{ welcome?: string }> };

export default function ProfilePage({ searchParams }: Props) {
  return (
    <>
      <PageHeader title="Profile" />
      <Suspense fallback={<p className="px-4 py-10 text-center text-muted">Loading…</p>}>
        <Profile searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Profile({ searchParams }: Props) {
  const [{ welcome }, { items, updated }] = await Promise.all([searchParams, getFeed()]);
  return <ProfileView items={items} now={new Date(updated).getTime()} welcome={welcome === "1"} />;
}
