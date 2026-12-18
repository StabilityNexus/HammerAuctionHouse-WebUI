"use client";

import { AlertTriangle, ChevronDown } from "lucide-react";
import { useSwitchChain } from "wagmi";
import { useWalletLink, WalletLinkButton } from "@stability-nexus/walletlink";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function WalletButton() {
  const { isConnected, chain } = useWalletLink();
  const { chains, switchChain } = useSwitchChain();
  const wrongNetwork = isConnected && !chain;

  const changeChain = (chainId: number) =>
    switchChain(
      { chainId },
      {
        onError: (err) =>
          toast.error("Could not switch network", {
            description:
              err.message?.includes("Unrecognized") ||
              err.message?.includes("not support")
                ? "Your wallet does not support this network. Try a wallet that allows adding custom chains."
                : err.message || "Please try again.",
          }),
      }
    );

  return (
    <div className="flex items-center gap-2">
      {wrongNetwork && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => chains[0] && changeChain(chains[0].id)}
          className="border-red-500 text-red-500 hover:bg-red-500/10 hover:text-red-500"
        >
          <AlertTriangle className="h-4 w-4 mr-1.5" />
          Wrong network
        </Button>
      )}

      {isConnected && chain && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="outline" size="sm" className="gap-1.5">
              <span className="max-w-[120px] truncate">{chain.name}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {chains.map((c) => (
              <DropdownMenuItem key={c.id} onSelect={() => changeChain(c.id)}>
                {c.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}

      <WalletLinkButton />
    </div>
  );
}
