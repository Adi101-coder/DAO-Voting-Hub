"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wallet, ChevronDown, Loader2, AlertTriangle, CheckCircle, User, LogOut } from "lucide-react"

interface WalletOption {
  id: string
  name: string
  icon: string
  description: string
}

const walletOptions: WalletOption[] = [
  {
    id: "metamask",
    name: "MetaMask",
    icon: "/metamask-logo.png",
    description: "Connect using browser wallet",
  },
  {
    id: "walletconnect",
    name: "WalletConnect",
    icon: "/placeholder-4hgoi.png",
    description: "Scan with mobile wallet",
  },
  {
    id: "coinbase",
    name: "Coinbase Wallet",
    icon: "/coinbase-wallet-logo.png",
    description: "Connect with Coinbase",
  },
  {
    id: "phantom",
    name: "Phantom",
    icon: "/phantom-wallet-logo.png",
    description: "Solana wallet support",
  },
]

export function WalletConnection() {
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState("")
  const [showWalletDialog, setShowWalletDialog] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState("")
  const [selectedWallet, setSelectedWallet] = useState("")

  const handleWalletSelect = async (walletId: string) => {
    setSelectedWallet(walletId)
    setIsConnecting(true)
    setError("")
    setShowWalletDialog(false)

    try {
      // Simulate wallet connection process
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Simulate random connection success/failure
      if (Math.random() > 0.3) {
        const mockAddress =
          "0x" + Math.random().toString(16).substr(2, 8) + "..." + Math.random().toString(16).substr(2, 4)
        setAddress(mockAddress)
        setIsConnected(true)
        setShowOnboarding(true)
      } else {
        throw new Error("Connection failed. Please try again or switch networks.")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to connect wallet")
    } finally {
      setIsConnecting(false)
      setSelectedWallet("")
    }
  }

  const handleDisconnect = () => {
    setIsConnected(false)
    setAddress("")
    setError("")
  }

  const handleConnectClick = () => {
    setShowWalletDialog(true)
    setError("")
  }

  return (
    <>
      {/* Connect Wallet Button / Connected State */}
      {!isConnected ? (
        <div className="flex flex-col items-end">
          <Button
            onClick={handleConnectClick}
            disabled={isConnecting}
            className="bg-blue-600 hover:bg-blue-700 text-white shadow-md cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 h-10 px-4 rounded-lg font-medium"
          >
            {isConnecting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Wallet className="h-4 w-4 mr-2" />
                Connect Wallet
              </>
            )}
          </Button>
          {error && (
            <Alert className="mt-2 w-64 bg-red-50 border-red-200">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-700 text-sm">{error}</AlertDescription>
            </Alert>
          )}
        </div>
      ) : (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="bg-blue-50/80 border-blue-200 text-blue-700 hover:bg-blue-100/80 backdrop-blur-sm cursor-pointer hover:shadow-md transition-all duration-200 h-10 px-4 rounded-full font-medium"
            >
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                {address}
                <ChevronDown className="h-4 w-4 ml-2" />
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-white/95 backdrop-blur-md border-blue-100 shadow-lg">
            <DropdownMenuItem className="text-gray-700 hover:text-blue-600 cursor-pointer">
              <User className="h-4 w-4 mr-2" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="text-gray-700 hover:text-red-600 cursor-pointer" onClick={handleDisconnect}>
              <LogOut className="h-4 w-4 mr-2" />
              Disconnect
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}

      {/* Wallet Selection Dialog */}
      <Dialog open={showWalletDialog} onOpenChange={setShowWalletDialog}>
        <DialogContent className="sm:max-w-md bg-white rounded-2xl shadow-2xl border-0">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-gray-900 text-center">Connect Your Wallet</DialogTitle>
          </DialogHeader>
          <div className="grid gap-3 py-4">
            {walletOptions.map((wallet) => (
              <button
                key={wallet.id}
                onClick={() => handleWalletSelect(wallet.id)}
                disabled={isConnecting}
                className="flex items-center p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-200 cursor-pointer group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <img src={wallet.icon || "/placeholder.svg"} alt={wallet.name} className="w-8 h-8 mr-4 rounded-lg" />
                <div className="flex-1 text-left">
                  <div className="font-medium text-gray-900 group-hover:text-blue-700">{wallet.name}</div>
                  <div className="text-sm text-gray-500">{wallet.description}</div>
                </div>
                {selectedWallet === wallet.id && isConnecting && (
                  <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                )}
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Onboarding Welcome Dialog */}
      <Dialog open={showOnboarding} onOpenChange={setShowOnboarding}>
        <DialogContent className="sm:max-w-lg bg-white rounded-2xl shadow-2xl border-0">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <DialogTitle className="text-2xl font-bold text-gray-900 text-center">Welcome to DUV DAO!</DialogTitle>
          </DialogHeader>
          <div className="py-6">
            <p className="text-gray-600 text-center mb-6">
              Your wallet has been successfully connected. Here's what you can do next:
            </p>
            <div className="space-y-4">
              <div className="flex items-start p-3 rounded-lg bg-blue-50">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                  1
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Join Waitlist</h4>
                  <p className="text-sm text-gray-600">Get early access to new features</p>
                </div>
              </div>
              <div className="flex items-start p-3 rounded-lg bg-blue-50">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                  2
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Complete Profile</h4>
                  <p className="text-sm text-gray-600">Add nickname and preferences (optional)</p>
                </div>
              </div>
              <div className="flex items-start p-3 rounded-lg bg-blue-50">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                  3
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Browse & Vote</h4>
                  <p className="text-sm text-gray-600">Explore proposals and participate in governance</p>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button onClick={() => setShowOnboarding(false)} variant="outline" className="flex-1 cursor-pointer">
                Skip for now
              </Button>
              <Button
                onClick={() => setShowOnboarding(false)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 cursor-pointer"
              >
                Get Started
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
