"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Vote, Clock, CheckCircle, Info, AlertCircle } from "lucide-react"

export function VotingSection() {
  const [voteAmount, setVoteAmount] = useState([50])
  const [inputValue, setInputValue] = useState("50")
  const [hasVoted, setHasVoted] = useState(false)
  const [votedAmount, setVotedAmount] = useState(0)
  const [error, setError] = useState("")
  const balance = 1000
  const maxVotePerProposal = 300

  const handleSliderChange = (value: number[]) => {
    setVoteAmount(value)
    setInputValue(value[0].toString())
    setError("")
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)

    const numValue = Number.parseInt(value)
    if (isNaN(numValue) || numValue < 1) {
      setError("Minimum vote is 1 DUV")
      return
    }
    if (numValue > balance) {
      setError("Insufficient balance")
      return
    }
    if (numValue > maxVotePerProposal) {
      setError("Maximum 300 DUV per proposal")
      return
    }

    setVoteAmount([numValue])
    setError("")
  }

  const handleVote = () => {
    setHasVoted(true)
    setVotedAmount(voteAmount[0])
  }

  const isValidVote = voteAmount[0] >= 1 && voteAmount[0] <= Math.min(balance, maxVotePerProposal) && !error

  return (
    <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 font-display">Voting Interface</h2>
          <p className="text-xl text-gray-600">
            Use your DUV tokens to vote on proposals. 1 DUV = 1 vote, max 300 per proposal.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Voting Interface */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Vote className="h-6 w-6 text-blue-600 mr-2" />
                Vote on Proposal
              </CardTitle>
              <CardDescription>Pixel Adventure Quest - A retro-style platformer with modern mechanics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {/* Balance and Limits */}
                <div className="flex flex-col sm:flex-row sm:justify-between text-sm bg-blue-50 p-3 rounded-lg">
                  <span className="font-medium">
                    Your Balance: <span className="text-blue-600">{balance} DUV</span>
                  </span>
                  <span className="font-medium">
                    Max per proposal: <span className="text-blue-600">300 DUV</span>
                  </span>
                </div>

                {/* Vote Amount Controls */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Vote Amount</label>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="h-4 w-4 text-gray-400 hover:text-blue-600 cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <div className="space-y-2 text-xs">
                            <p>• 1 DUV = 1 vote</p>
                            <p>• Maximum 300 votes per proposal</p>
                            <p>• Testnet: Tokens burned regardless of result</p>
                            <p>• Mainnet: Tokens only burned if proposal wins</p>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>

                  {/* Desktop Layout: Side by side */}
                  <div className="hidden sm:flex items-center space-x-4">
                    <div className="flex-1">
                      <Slider
                        value={voteAmount}
                        onValueChange={handleSliderChange}
                        max={Math.min(balance, maxVotePerProposal)}
                        min={1}
                        step={1}
                        className="w-full [&_[role=slider]]:bg-blue-600 [&_[role=slider]]:border-blue-600 [&_.bg-primary]:bg-blue-600"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>1</span>
                        <span>{Math.min(balance, maxVotePerProposal)}</span>
                      </div>
                    </div>
                    <Input
                      type="number"
                      value={inputValue}
                      onChange={handleInputChange}
                      min={1}
                      max={Math.min(balance, maxVotePerProposal)}
                      className="w-24 text-center focus:border-blue-500 focus:ring-blue-500"
                      placeholder="Amount"
                    />
                  </div>

                  {/* Mobile Layout: Stacked */}
                  <div className="sm:hidden space-y-3">
                    <div>
                      <Slider
                        value={voteAmount}
                        onValueChange={handleSliderChange}
                        max={Math.min(balance, maxVotePerProposal)}
                        min={1}
                        step={1}
                        className="w-full [&_[role=slider]]:bg-blue-600 [&_[role=slider]]:border-blue-600 [&_.bg-primary]:bg-blue-600"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>1</span>
                        <span>{Math.min(balance, maxVotePerProposal)}</span>
                      </div>
                    </div>
                    <Input
                      type="number"
                      value={inputValue}
                      onChange={handleInputChange}
                      min={1}
                      max={Math.min(balance, maxVotePerProposal)}
                      className="w-full text-center focus:border-blue-500 focus:ring-blue-500"
                      placeholder="Enter vote amount"
                    />
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="flex items-center space-x-2 text-red-600 text-sm">
                      <AlertCircle className="h-4 w-4" />
                      <span>{error}</span>
                    </div>
                  )}
                </div>

                {/* Testnet Notice */}
                <Card className="bg-yellow-50 border-yellow-200">
                  <CardContent className="pt-4">
                    <div className="flex items-start space-x-3">
                      <Info className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <p className="text-yellow-800 font-medium mb-1">Testnet Notice</p>
                        <p className="text-yellow-700">
                          In testnet, tokens will be burned regardless of voting result. In mainnet, tokens are only
                          burned if proposal wins.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Vote Button */}
                {!hasVoted ? (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        disabled={!isValidVote}
                        className="w-full text-lg py-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200"
                      >
                        Vote {voteAmount[0]} DUV
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle className="text-xl">Confirm Vote</DialogTitle>
                        <DialogDescription className="text-base">
                          You will vote <span className="font-bold text-blue-600">{voteAmount[0]} DUV</span> for
                          <span className="font-medium"> "Pixel Adventure Quest"</span>.
                          <br />
                          <span className="text-red-600 font-medium">In testnet, tokens will be burned.</span>
                        </DialogDescription>
                      </DialogHeader>
                      <div className="flex space-x-4 mt-6">
                        <DialogTrigger asChild>
                          <Button variant="outline" className="flex-1 bg-transparent hover:bg-gray-50">
                            Cancel
                          </Button>
                        </DialogTrigger>
                        <Button onClick={handleVote} className="flex-1 bg-blue-600 hover:bg-blue-700">
                          Confirm Vote
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                ) : (
                  <Button
                    disabled
                    className="w-full text-lg py-6 bg-green-100 text-green-700 border border-green-200 cursor-default"
                  >
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Voted {votedAmount} DUV
                  </Button>
                )}

                {/* After Voting Feedback */}
                {hasVoted && (
                  <div className="text-sm bg-green-50 border border-green-200 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 text-green-700">
                      <CheckCircle className="h-4 w-4" />
                      <span className="font-medium">
                        Voted {votedAmount} DUV, remaining balance: {balance - votedAmount} DUV
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Voting Results */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Voting Results</CardTitle>
                <CardDescription>
                  <Badge variant="outline" className="border-green-500 text-green-700">
                    <Clock className="h-3 w-3 mr-1" />
                    Voting ends Sep 30
                  </Badge>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Total Votes</span>
                    <span>2,450 DUV</span>
                  </div>
                  <Progress value={65} className="h-3" />
                  <div className="text-sm text-gray-500 mt-1">65% approval</div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">1,593</div>
                    <div className="text-sm text-green-700">For</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">857</div>
                    <div className="text-sm text-red-700">Against</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Voting Rules</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>1 DUV token = 1 vote</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Maximum 300 votes per proposal</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Voting period: 7 days</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Testnet: Tokens burned regardless</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
