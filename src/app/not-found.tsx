import Link from "next/link";

import { PageTitle } from "@/components/PageTitle";

export default function NotFound() {
  return (
    <>
      <PageTitle title="This page does not exist">The address may be wrong, or the page has moved.</PageTitle>
      <div className="wrap page">
        <Link href="/" className="button">
          Go to the home page
        </Link>
      </div>
    </>
  );
}
