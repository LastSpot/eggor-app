"use client";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronsUpDown, Landmark } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import BankAccountCard from "./BankAccountCard";
import ModifyBankButton from "./ModifyBankButton";
import UnlinkButton from "./UnlinkButton";
import { PlaidAccount, PlaidItem } from "@/types/Plaid";

export default function BankCollapse({ items }: { items: PlaidItem }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <div
        className="flex items-center justify-between gap-4 border-2 rounded-lg px-4 mb-2"
        style={{ borderColor: items.institution_color }}
      >
        <div className="flex flex-row items-center gap-1">
          {items.institution_logo ? (
            <Image
              src={`data:image/png;base64,${items.institution_logo}`}
              alt={items.institution_name}
              width={20}
              height={20}
            />
          ) : (
            <Landmark className="size-4" />
          )}
          <h4 className={`text-sm font-semibold ${items.institution_color}`}>
            {items.institution_name}
          </h4>
        </div>
        <div className="flex flex-row items-center gap-2">
          <ModifyBankButton institution_id={items.institution_id} />
          <UnlinkButton institution_id={items.institution_id} />
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="icon" className="size-8">
              <ChevronsUpDown />
              <span className="sr-only">Toggle</span>
            </Button>
          </CollapsibleTrigger>
        </div>
      </div>
      <CollapsibleContent className="flex flex-col gap-2">
        {items.accounts.map((account: PlaidAccount) => (
          <BankAccountCard
            key={account.account_id}
            account={account}
            color={items.institution_color}
          />
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}
