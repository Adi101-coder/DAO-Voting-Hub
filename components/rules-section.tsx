import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Vote, FileText, Gift, Coins, ChevronDown } from "lucide-react"

export function RulesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 font-display">Rules & Rewards</h2>
          <p className="text-xl text-gray-600">Understanding the platform mechanics, voting rules, and reward system</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Rules */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Vote className="h-6 w-6 text-blue-600 mr-2" />
                  Voting Rules
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Vote Weight</span>
                  <Badge variant="outline">1 DUV = 1 Vote</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Max per Proposal</span>
                  <Badge variant="outline">300 DUV</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Voting Cycle</span>
                  <Badge variant="outline">7 Days</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Testnet Token Burn</span>
                  <Badge variant="destructive">All Votes</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-6 w-6 text-blue-600 mr-2" />
                  Proposal Rules
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Stake Required</span>
                  <Badge variant="outline">500 DUV</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Title Limit</span>
                  <Badge variant="outline">15 Words</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Description</span>
                  <Badge variant="outline">100-300 Words</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Stake Return</span>
                  <Badge variant="secondary">After Voting</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Rewards */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Gift className="h-6 w-6 text-blue-600 mr-2" />
                  Mainnet Rewards
                </CardTitle>
                <CardDescription>Rewards available when mainnet launches (requires Twitter binding)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium">Register + Bind Twitter</span>
                    <Badge className="bg-blue-600">5 DUV</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="font-medium">Monthly Active + Bind</span>
                    <Badge className="bg-green-600">1 DUV</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <span className="font-medium">Proposal Passes Review</span>
                    <Badge className="bg-purple-600">20 DUV</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <span className="font-medium">Proposal Wins Vote</span>
                    <Badge className="bg-yellow-600">1,000 DUV</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                    <span className="font-medium">Genesis NFT</span>
                    <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">First Round</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Coins className="h-6 w-6 text-blue-600 mr-2" />
                  Funds & Governance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Testnet uses test tokens for experimentation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Mainnet will use real DUV tokens</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>All transactions are transparent and auditable</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Community governance for platform decisions</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h3>
          <div className="max-w-3xl mx-auto space-y-4">
            <Collapsible>
              <CollapsibleTrigger className="flex items-center justify-between w-full p-4 bg-white border rounded-lg hover:bg-gray-50">
                <span className="font-medium text-left">How do I get DUV test tokens?</span>
                <ChevronDown className="h-5 w-5" />
              </CollapsibleTrigger>
              <CollapsibleContent className="p-4 border-x border-b rounded-b-lg bg-gray-50">
                <p className="text-gray-700">
                  Join the waitlist by connecting your wallet and filling out the registration form. Test tokens will be
                  distributed to waitlist members before each voting cycle.
                </p>
              </CollapsibleContent>
            </Collapsible>

            <Collapsible>
              <CollapsibleTrigger className="flex items-center justify-between w-full p-4 bg-white border rounded-lg hover:bg-gray-50">
                <span className="font-medium text-left">What happens to my staked tokens?</span>
                <ChevronDown className="h-5 w-5" />
              </CollapsibleTrigger>
              <CollapsibleContent className="p-4 border-x border-b rounded-b-lg bg-gray-50">
                <p className="text-gray-700">
                  Staked tokens (500 DUV) are returned after the voting period ends, regardless of whether your proposal
                  wins or loses. Tokens are only confiscated if rules are broken.
                </p>
              </CollapsibleContent>
            </Collapsible>

            <Collapsible>
              <CollapsibleTrigger className="flex items-center justify-between w-full p-4 bg-white border rounded-lg hover:bg-gray-50">
                <span className="font-medium text-left">When will mainnet launch?</span>
                <ChevronDown className="h-5 w-5" />
              </CollapsibleTrigger>
              <CollapsibleContent className="p-4 border-x border-b rounded-b-lg bg-gray-50">
                <p className="text-gray-700">
                  Mainnet launch date will be announced after successful testnet completion. Twitter integration and
                  real DUV rewards will be available on mainnet.
                </p>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
      </div>
    </section>
  )
}
