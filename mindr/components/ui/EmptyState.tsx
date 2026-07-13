import type { ReactNode } from "react";
import MindRMascot from "@/components/mascot/MindRMascot";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  message?: string;
}

export default function EmptyState({ title, description, action, message }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-seam bg-surface px-6 py-12 text-center">
      <MindRMascot state="concerned" size={88} message={message} />
      <h3 className="font-display text-xl font-bold text-snow">{title}</h3>
      <p className="max-w-md text-fog">{description}</p>
      {action}
    </div>
  );
}
