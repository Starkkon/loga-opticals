import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="bg-primary px-4 py-2 text-center text-xs text-primary-foreground">
      <Link href="/appointment" className="underline-offset-4 hover:underline">
        Free eye checkup available. Request an appointment
      </Link>
    </div>
  );
}
