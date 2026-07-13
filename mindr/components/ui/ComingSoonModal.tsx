"use client";

import Modal from "./Modal";
import MindRMascot from "@/components/mascot/MindRMascot";
import Button from "./Button";

interface ComingSoonModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

export default function ComingSoonModal({
  open,
  onClose,
  title = "Coming Soon",
  message = "This part of MindR will be connected in the next build phase. Everything you see today is a working demonstration of the planned product.",
}: ComingSoonModalProps) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <div className="flex flex-col items-center gap-4 text-center">
        <MindRMascot state="idle" size={84} />
        <p className="leading-relaxed text-fog">{message}</p>
        <Button onClick={onClose} className="w-full sm:w-auto">
          Got It
        </Button>
      </div>
    </Modal>
  );
}
