import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageSheet } from "../../_components/page-sheet";
import { caseStudies } from "../../_lib/case-studies";
import { getLatestVersion } from "../../_lib/npm";
import { CaseStudy } from "../_components/case-study";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

function findStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = findStudy((await params).slug);
  if (!study) return {};

  return {
    title: `${study.packageName} — Eze Arinze`,
    description: study.description,
  };
}

// The sheet renders at once, so the page turn has something to move.
// Anything that needs the URL waits inside Suspense.
export default function CaseStudyPage({ params }: Props) {
  return (
    <PageSheet>
      <Suspense fallback={null}>
        <Study params={params} />
      </Suspense>
    </PageSheet>
  );
}

async function Study({ params }: Props) {
  const { slug } = await params;
  const study = findStudy(slug);
  if (!study) notFound();

  const version = await getLatestVersion(study.packageName);

  return (
    <CaseStudy
      title={study.packageName}
      // The four main pages come first, then the studies.
      page={String(caseStudies.indexOf(study) + 5).padStart(2, "0")}
      standfirst={study.standfirst}
      details={[
        "PUBLISHED PACKAGE",
        ...(version ? [`v${version}`] : []),
        "TYPESCRIPT",
      ]}
      links={[
        { label: "NPM", href: `https://npmx.dev/package/${study.packageName}` },
        {
          label: "SOURCE",
          href: `https://github.com/EzeArinze/${study.packageName}`,
        },
      ]}
      backTo={`/#${study.slug}`}
      sections={study.sections}
    />
  );
}
