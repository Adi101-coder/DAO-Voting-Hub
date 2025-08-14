"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Mail, Send, AlertTriangle, CheckCircle, Pin } from "lucide-react"

export function MessagingSection() {
  const [selectedMessage, setSelectedMessage] = useState(0)

  const messages = [
    {
      id: 1,
      subject: "Congratulations! Your proposal won",
      sender: "GameDAO Official",
      preview: "Your proposal 'Pixel Adventure Quest' has been selected...",
      time: "2 hours ago",
      unread: true,
      official: true,
      priority: true,
    },
    {
      id: 2,
      subject: "Voting reminder",
      sender: "GameDAO System",
      preview: "Don't forget to vote on active proposals...",
      time: "1 day ago",
      unread: false,
      official: true,
      priority: false,
    },
    {
      id: 3,
      subject: "Welcome to GameDAO Testnet",
      sender: "GameDAO Team",
      preview: "Thank you for joining our testnet community...",
      time: "3 days ago",
      unread: false,
      official: true,
      priority: false,
    },
  ]

  return (
    <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 font-display">Messaging System</h2>
          <p className="text-xl text-gray-600">Secure wallet-linked communication for winners and important updates</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Message List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mail className="h-5 w-5 text-blue-600 mr-2" />
                  Inbox
                  <Badge variant="destructive" className="ml-2">
                    1
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-0">
                  {messages.map((message, index) => (
                    <div
                      key={message.id}
                      className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors ${
                        selectedMessage === index ? "bg-blue-50 border-l-4 border-l-blue-600" : ""
                      } ${message.unread ? "bg-blue-25" : ""}`}
                      onClick={() => setSelectedMessage(index)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {message.priority && <Pin className="h-4 w-4 text-blue-600" />}
                          <h4 className={`text-sm ${message.unread ? "font-bold" : "font-medium"}`}>
                            {message.subject}
                          </h4>
                        </div>
                        <span className="text-xs text-gray-500">{message.time}</span>
                      </div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm text-gray-600">{message.sender}</span>
                        {message.official && <CheckCircle className="h-4 w-4 text-green-500" />}
                      </div>
                      <p className="text-sm text-gray-500 truncate">{message.preview}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Message Detail */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    {messages[selectedMessage].subject}
                    {messages[selectedMessage].official && <CheckCircle className="h-5 w-5 text-green-500 ml-2" />}
                  </CardTitle>
                  <Badge variant={messages[selectedMessage].unread ? "default" : "secondary"}>
                    {messages[selectedMessage].unread ? "Unread" : "Read"}
                  </Badge>
                </div>
                <CardDescription>
                  From: {messages[selectedMessage].sender} • {messages[selectedMessage].time}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Safety Warning */}
                <Card className="bg-yellow-50 border-yellow-200">
                  <CardContent className="pt-4">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-yellow-800 mb-1">Security Notice</h4>
                        <p className="text-sm text-yellow-700">
                          GameDAO will never ask for your private keys or seed phrases. Be cautious of scam messages and
                          always verify official communications.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Message Content */}
                <div className="bg-white p-6 rounded-lg border">
                  <div className="prose max-w-none">
                    {selectedMessage === 0 && (
                      <div>
                        <h3 className="text-lg font-semibold mb-4">Congratulations! 🎉</h3>
                        <p className="mb-4">
                          We're excited to inform you that your proposal "Pixel Adventure Quest" has been selected by
                          the community with 65% approval rating!
                        </p>
                        <p className="mb-4">
                          <strong>Next Steps:</strong>
                        </p>
                        <ul className="list-disc pl-6 mb-4">
                          <li>Your 1,000 DUV reward has been credited to your wallet</li>
                          <li>Development funding will be released in milestones</li>
                          <li>Our team will contact you within 48 hours for next steps</li>
                        </ul>
                        <p>Thank you for contributing to the GameDAO ecosystem!</p>
                      </div>
                    )}
                    {selectedMessage === 1 && (
                      <div>
                        <h3 className="text-lg font-semibold mb-4">Voting Reminder</h3>
                        <p className="mb-4">
                          There are currently 3 active proposals in the voting phase. Your participation helps shape the
                          future of gaming!
                        </p>
                        <p>Voting ends in 2 days. Make sure to cast your votes before the deadline.</p>
                      </div>
                    )}
                    {selectedMessage === 2 && (
                      <div>
                        <h3 className="text-lg font-semibold mb-4">Welcome to GameDAO! 🎮</h3>
                        <p className="mb-4">
                          Thank you for joining our testnet community. You're now part of the decentralized future of
                          game development and funding.
                        </p>
                        <p>
                          Your test DUV tokens have been credited to your wallet. Start exploring proposals and cast
                          your first vote!
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Reply Section */}
                <div className="space-y-4">
                  <h4 className="font-semibold">Reply</h4>
                  <Textarea placeholder="Type your reply..." rows={4} />
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Send className="h-4 w-4 mr-2" />
                    Send Reply
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
