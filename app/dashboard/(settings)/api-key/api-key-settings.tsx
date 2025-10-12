"use client";

import { CheckIcon, ClipboardIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export const ApiKeySettings = ({ apiKey }: { apiKey: string }) => {
  const [copySuccess, setCopySuccess] = useState(false);

  const copyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <Card className="w-full max-w-xl">
      <div>
        <Label>Your API Key</Label>
        <div className="relative mt-1">
          <Input type="password" value={apiKey} readOnly />
          <div className="absolute inset-y-0 right-0 flex items-center space-x-0.5">
            <Button
              variant="ghost"
              onClick={copyApiKey}
              className="focus:ring-brand-500 w-10 p-1 focus:ring-2 focus:outline-none"
            >
              {copySuccess ? (
                <CheckIcon className="text-brand-900 size-4" />
              ) : (
                <ClipboardIcon className="text-brand-900 size-4" />
              )}
            </Button>
          </div>
        </div>

        <p className="mt-2 text-sm/6 text-gray-600">
          Keep your key secret and do not share it with others.
        </p>
      </div>
    </Card>
  );
};
