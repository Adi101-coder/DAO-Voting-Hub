"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Gift, Trophy, CheckCircle, Sparkles, Users, Zap } from "lucide-react"

export function WaitlistSection() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-blue-50 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,197,253,0.1),transparent_50%)]"></div>

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4 mr-2" />
            Limited Time • Genesis Members Only
          </div>
          <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-6 font-display">
            Join the Testnet Waitlist
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Get early access to DUV test tokens and exclusive Genesis Member rewards. Be part of the future of
            decentralized gaming governance.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1">
            <CardHeader className="text-center pb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Gift className="h-10 w-10 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold text-gray-900 mb-3">Join Waitlist</CardTitle>
              <CardDescription className="text-lg text-gray-600 leading-relaxed">
                Join the Testnet waitlist to get free DUV test tokens and a Genesis Member reward!
              </CardDescription>
            </CardHeader>
            <CardContent className="px-8 pb-8">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg py-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105">
                    <Gift className="h-6 w-6 mr-3" />
                    Join Waitlist Now
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md bg-white/95 backdrop-blur-md border-0 shadow-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-gray-900">Join Waitlist</DialogTitle>
                    <DialogDescription className="text-gray-600">
                      Fill out the form below to join the testnet waitlist
                    </DialogDescription>
                  </DialogHeader>
                  {!isSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                          Email for notifications
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          required
                          className="mt-2 h-12 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-lg"
                        />
                      </div>
                      <div>
                        <Label htmlFor="discord" className="text-sm font-medium text-gray-700">
                          Discord ID (optional)
                        </Label>
                        <Input
                          id="discord"
                          placeholder="username#1234"
                          className="mt-2 h-12 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-lg"
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 h-12 rounded-lg cursor-pointer"
                      >
                        Submit Application
                      </Button>
                    </form>
                  ) : (
                    <div className="text-center py-8">
                      <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
                      <h3 className="text-xl font-bold text-green-600 mb-3">You have joined the waitlist!</h3>
                      <p className="text-gray-600">We'll notify you when your test tokens are ready.</p>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Trophy className="h-8 w-8 text-yellow-300 mr-3" />
                  Genesis Member Rewards
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-yellow-300 rounded-full flex-shrink-0"></div>
                  <span className="text-blue-50">Free DUV test tokens for voting</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-yellow-300 rounded-full flex-shrink-0"></div>
                  <span className="text-blue-50">Exclusive Genesis NFT for early joiners</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-yellow-300 rounded-full flex-shrink-0"></div>
                  <span className="text-blue-50">Extra test DUV tokens bonus</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-yellow-300 rounded-full flex-shrink-0"></div>
                  <span className="text-blue-50">Priority access to new features</span>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 text-center p-6">
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">1000+</h3>
                <p className="text-gray-600 text-sm">Early Members</p>
              </Card>

              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 text-center p-6">
                <Zap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">24h</h3>
                <p className="text-gray-600 text-sm">Fast Access</p>
              </Card>
            </div>

            <Card className="border-0 shadow-lg bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200 hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-8">
                <div className="text-center">
                  <Sparkles className="h-8 w-8 text-yellow-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-yellow-800 mb-3">Early Joiner Bonus</h3>
                  <p className="text-yellow-700 leading-relaxed">
                    First 1000 members get additional rewards and exclusive access to premium features
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
