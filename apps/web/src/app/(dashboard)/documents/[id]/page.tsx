import type { JSX } from "react";
import { EditorClient } from "@/components/features/editor/editor-client";

export default async function DocumentEditorPage({
  params,
}: Readonly<{
  params: Promise<{ id: string }>;
}>): Promise<JSX.Element> {
  await params;
  return <EditorClient />;
}
