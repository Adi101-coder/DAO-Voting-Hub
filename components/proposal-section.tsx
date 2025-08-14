"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  FileText,
  Clock,
  Eye,
  Heart,
  Calendar,
  Info,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Upload,
  Loader2,
  Filter,
  ThumbsUp,
  ThumbsDown,
  Timer,
  User,
} from "lucide-react"

export function ProposalSection() {
  const [title, setTitle] = useState("")
  const [subtitle, setSubtitle] = useState("")
  const [body, setBody] = useState("")
  const [attachmentLink, setAttachmentLink] = useState("")
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [errors, setErrors] = useState<string[]>([])

  const [statusFilter, setStatusFilter] = useState("all")
  const [cycleFilter, setCycleFilter] = useState("all")

  const getTitleWordCount = () => (title.trim() === "" ? 0 : title.trim().split(/\s+/).length)
  const getSubtitleWordCount = () => (subtitle.trim() === "" ? 0 : subtitle.trim().split(/\s+/).length)
  const getBodyWordCount = () => (body.trim() === "" ? 0 : body.trim().split(/\s+/).length)

  const titleCount = getTitleWordCount()
  const subtitleCount = getSubtitleWordCount()
  const bodyCount = getBodyWordCount()

  const validateForm = () => {
    const newErrors: string[] = []

    if (title.trim() === "") newErrors.push("Title is required")
    if (titleCount > 15) newErrors.push("Title exceeds 15 words")
    if (subtitle.trim() === "") newErrors.push("Subtitle is required")
    if (subtitleCount > 35) newErrors.push("Subtitle exceeds 35 words")
    if (body.trim() === "") newErrors.push("Description is required")
    if (bodyCount < 100) newErrors.push("Description must be at least 100 words")
    if (bodyCount > 300) newErrors.push("Description exceeds 300 words")

    setErrors(newErrors)
    return newErrors.length === 0
  }

  const handleSubmit = () => {
    if (validateForm()) {
      setShowConfirmDialog(true)
    }
  }

  const handleConfirmSubmit = async () => {
    setIsSubmitting(true)
    setShowConfirmDialog(false)

    // Simulate wallet transaction
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setShowSuccess(true)
      // Reset form
      setTitle("")
      setSubtitle("")
      setBody("")
      setAttachmentLink("")
    } catch (error) {
      setErrors(["Transaction failed. Please try again."])
    } finally {
      setIsSubmitting(false)
    }
  }

  const ProposalCard = ({ proposal }: { proposal: any }) => {
    const getStatusBadge = () => {
      switch (proposal.status) {
        case "proposal":
          return (
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
              <Clock className="h-3 w-3 mr-1" />
              Proposal phase - Voting starts Sep 23
            </Badge>
          )
        case "voting":
          return (
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
              <Timer className="h-3 w-3 mr-1" />
              Voting - ends Sep 30
            </Badge>
          )
        case "ended":
          return (
            <Badge variant={proposal.result === "approved" ? "default" : "destructive"}>
              {proposal.result === "approved" ? "Approved" : "Rejected"}
            </Badge>
          )
        default:
          return null
      }
    }

    const getVotePercentage = () => {
      if (proposal.votes.total === 0) return 0
      return Math.round((proposal.votes.yes / proposal.votes.total) * 100)
    }

    return (
      <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-bold">{proposal.title}</CardTitle>
          <CardDescription className="text-gray-600">{proposal.subtitle}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Author Info */}
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <User className="h-4 w-4" />
            <span>{proposal.author}</span>
            {proposal.authorTwitter && <span className="text-blue-600">({proposal.authorTwitter})</span>}
          </div>

          {/* Status */}
          <div>{getStatusBadge()}</div>

          {/* Voting Progress (only for voting phase) */}
          {proposal.status === "voting" && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Support: {getVotePercentage()}%</span>
                <span>{proposal.votes.total} votes</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${getVotePercentage()}%` }}
                ></div>
              </div>
              <div className="flex space-x-2">
                <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700 cursor-pointer">
                  <ThumbsUp className="h-4 w-4 mr-1" />
                  Vote Yes
                </Button>
                <Button size="sm" variant="outline" className="flex-1 cursor-pointer bg-transparent">
                  <ThumbsDown className="h-4 w-4 mr-1" />
                  Vote No
                </Button>
              </div>
            </div>
          )}

          {/* Metrics */}
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Eye className="h-4 w-4" />
                <span>{proposal.views}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart className="h-4 w-4" />
                <span>{proposal.saves}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{proposal.submitDate}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const mockProposals = [
    {
      id: 1,
      title: "Pixel Adventure Quest",
      subtitle: "A retro-style platformer with modern mechanics",
      author: "0x1234...5678",
      authorTwitter: "@gamedev123",
      status: "proposal",
      cycle: "round1",
      submitDate: "Sep 5",
      views: 234,
      saves: 45,
      votes: { yes: 0, no: 0, total: 0 },
      votingEnds: null,
    },
    {
      id: 2,
      title: "Card Master Arena",
      subtitle: "Strategic card battler with unique mechanics",
      author: "0x9876...5432",
      authorTwitter: "@cardmaster",
      status: "voting",
      cycle: "round1",
      submitDate: "Sep 8",
      views: 189,
      saves: 32,
      votes: { yes: 156, no: 44, total: 200 },
      votingEnds: "Sep 30",
    },
    {
      id: 3,
      title: "Puzzle Dimension",
      subtitle: "Mind-bending 3D puzzle experience",
      author: "0x5555...7777",
      authorTwitter: "@puzzleguru",
      status: "ended",
      cycle: "round0",
      submitDate: "Aug 15",
      views: 445,
      saves: 89,
      votes: { yes: 320, no: 125, total: 445 },
      votingEnds: null,
      result: "approved",
    },
  ]

  const filteredProposals = mockProposals.filter((proposal) => {
    if (statusFilter !== "all" && proposal.status !== statusFilter) return false
    if (cycleFilter !== "all" && proposal.cycle !== cycleFilter) return false
    return true
  })

  const currentProposals = filteredProposals.filter((p) => p.cycle === "round1")
  const historyProposals = filteredProposals.filter((p) => p.cycle !== "round1")

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 font-display">Submit Game Proposal</h2>
          <p className="text-xl text-gray-600">
            Share your game idea with the community and get funding through decentralized voting
          </p>
        </div>

        {showSuccess && (
          <Alert className="mb-8 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Proposal submitted successfully! Your submission is now waiting for review.
            </AlertDescription>
          </Alert>
        )}

        {errors.length > 0 && (
          <Alert className="mb-8 border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              <ul className="list-disc list-inside space-y-1">
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <Card className="max-w-4xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-6 w-6 text-blue-600 mr-2" />
                  New Proposal
                </CardTitle>
                <CardDescription>Submit your game idea for community review and funding</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="title" className="text-base font-semibold">
                      Proposal Title
                    </Label>
                    <Input
                      id="title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Enter your game title..."
                      className="mt-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                    />
                    <div className={`text-sm mt-1 ${titleCount > 15 ? "text-red-500" : "text-gray-500"}`}>
                      {titleCount}/15 words {titleCount > 15 && "⚠️ Too many words"}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subtitle" className="text-base font-semibold">
                      Subtitle/Tagline
                    </Label>
                    <Input
                      id="subtitle"
                      value={subtitle}
                      onChange={(e) => setSubtitle(e.target.value)}
                      placeholder="Brief description..."
                      className="mt-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                    />
                    <div className={`text-sm mt-1 ${subtitleCount > 35 ? "text-red-500" : "text-gray-500"}`}>
                      {subtitleCount}/35 words {subtitleCount > 35 && "⚠️ Too many words"}
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="body" className="text-base font-semibold">
                    Game Description
                  </Label>
                  <Textarea
                    id="body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Describe your gameplay, core mechanics, target audience, and what makes it innovative..."
                    rows={8}
                    className="mt-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500 transition-colors resize-none"
                  />
                  <div
                    className={`text-sm mt-1 ${bodyCount < 100 || bodyCount > 300 ? "text-red-500" : "text-gray-500"}`}
                  >
                    {bodyCount}/300 words
                    {bodyCount < 100 && " ⚠️ Minimum 100 words required"}
                    {bodyCount > 300 && " ⚠️ Maximum 300 words exceeded"}
                  </div>
                </div>

                <div>
                  <Label htmlFor="attachment" className="text-base font-semibold">
                    Attachment (Optional)
                  </Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      id="attachment"
                      value={attachmentLink}
                      onChange={(e) => setAttachmentLink(e.target.value)}
                      placeholder="Paste image or document link here..."
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                    />
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Upload className="h-4 w-4" />
                      <span>For testnet: Paste links to images or PDFs (1-2 files recommended)</span>
                    </div>
                  </div>
                </div>

                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="pt-4">
                    <div className="flex items-start space-x-3">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="h-5 w-5 text-blue-600 mt-0.5 cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <div className="space-y-2 text-sm">
                              <p>
                                <strong>Stake Details:</strong>
                              </p>
                              <p>• Returned after voting (if passed review)</p>
                              <p>• Returned immediately (if rejected)</p>
                              <p>• Confiscated (if breaking rules)</p>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <div>
                        <h4 className="font-semibold text-blue-900 mb-2">Stake 500 DUV Required</h4>
                        <p className="text-blue-800 text-sm">
                          A refundable deposit is required to prevent spam. Your tokens will be returned based on the
                          review outcome.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-lg py-6 cursor-pointer transition-colors"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Proposal (Stake 500 DUV)"
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setTitle("")
                      setSubtitle("")
                      setBody("")
                      setAttachmentLink("")
                      setErrors([])
                    }}
                    className="px-8 py-6 cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800 flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2" />✅ Suitable Games
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-green-700">
                <div>• Simple, small games</div>
                <div>• Casual and pixel art games</div>
                <div>• Turn-based strategy</div>
                <div>• Card games</div>
                <div>• Puzzle games</div>
              </CardContent>
            </Card>

            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="text-red-800 flex items-center">
                  <XCircle className="h-5 w-5 mr-2" />🚫 Not Suitable
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-red-700">
                <div>• Large open world games</div>
                <div>• AAA complexity projects</div>
                <div>• Heavy AI story games</div>
                <div>• Offensive content</div>
                <div>• Spam submissions</div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 font-display">Proposal Hall</h3>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-600" />
              <span className="font-medium">Filters:</span>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="proposal">Proposal Phase</SelectItem>
                <SelectItem value="voting">Voting Phase</SelectItem>
                <SelectItem value="ended">Ended</SelectItem>
              </SelectContent>
            </Select>
            <Select value={cycleFilter} onValueChange={setCycleFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by cycle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cycles</SelectItem>
                <SelectItem value="round1">Round 1</SelectItem>
                <SelectItem value="round0">Round 0</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Current Round */}
          {currentProposals.length > 0 && (
            <div className="mb-12">
              <h4 className="text-xl font-semibold mb-6 flex items-center">
                <div className="w-3 h-3 bg-blue-600 rounded-full mr-2"></div>
                Round 1 - Current
              </h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentProposals.map((proposal) => (
                  <ProposalCard key={proposal.id} proposal={proposal} />
                ))}
              </div>
            </div>
          )}

          {/* History */}
          {historyProposals.length > 0 && (
            <div>
              <h4 className="text-xl font-semibold mb-6 flex items-center">
                <div className="w-3 h-3 bg-gray-400 rounded-full mr-2"></div>
                History
              </h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {historyProposals.map((proposal) => (
                  <ProposalCard key={proposal.id} proposal={proposal} />
                ))}
              </div>
            </div>
          )}

          {filteredProposals.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg">No proposals found matching your filters.</div>
            </div>
          )}
        </div>
      </div>

      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Proposal Submission</DialogTitle>
            <DialogDescription>Please review your stake details before proceeding.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Stake Details</h4>
              <div className="space-y-1 text-sm text-blue-800">
                <p>• Amount: 500 DUV tokens</p>
                <p>• Returned after voting (if approved)</p>
                <p>• Returned immediately (if rejected)</p>
                <p>• Confiscated only if breaking rules</p>
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Your Proposal</h4>
              <p className="text-sm text-gray-600 mb-1">
                <strong>Title:</strong> {title}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Subtitle:</strong> {subtitle}
              </p>
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)} className="cursor-pointer">
              Cancel
            </Button>
            <Button onClick={handleConfirmSubmit} className="bg-blue-600 hover:bg-blue-700 cursor-pointer">
              Sign Transaction & Submit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
