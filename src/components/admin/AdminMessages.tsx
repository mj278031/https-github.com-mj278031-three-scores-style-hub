import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { RefreshCw, Eye, Mail } from "lucide-react";

interface AdminMessagesProps {
  onUpdate?: () => void;
}

const AdminMessages = ({ onUpdate }: AdminMessagesProps) => {
  const { toast } = useToast();
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      setLoading(true);
      const data = await api.getContactMessages();
      setMessages(data);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load messages",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleViewMessage = async (message: any) => {
    setSelectedMessage(message);
    setDialogOpen(true);
    
    if (!message.read) {
      try {
        await api.markMessageAsRead(message._id);
        loadMessages();
        onUpdate?.();
      } catch (error: any) {
        console.error("Failed to mark message as read:", error);
      }
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Contact Messages</CardTitle>
              <CardDescription>
                {unreadCount > 0 ? `${unreadCount} unread message(s)` : "All messages read"}
              </CardDescription>
            </div>
            <Button onClick={loadMessages} variant="outline" size="sm" disabled={loading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">Loading messages...</div>
          ) : messages.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No messages yet</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {messages.map((message) => (
                    <TableRow key={message._id} className={!message.read ? "bg-blue-50/50" : ""}>
                      <TableCell>{formatDate(message.createdAt)}</TableCell>
                      <TableCell className="font-medium">{message.name}</TableCell>
                      <TableCell>{message.email}</TableCell>
                      <TableCell>{message.subject || "-"}</TableCell>
                      <TableCell>
                        {message.read ? (
                          <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
                            Read
                          </span>
                        ) : (
                          <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800 font-semibold">
                            New
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button onClick={() => handleViewMessage(message)} variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Message from {selectedMessage?.name}</DialogTitle>
            <DialogDescription>{selectedMessage?.email}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {selectedMessage?.subject && (
              <div>
                <h4 className="text-sm font-semibold mb-1">Subject</h4>
                <p className="text-sm text-muted-foreground">{selectedMessage.subject}</p>
              </div>
            )}
            <div>
              <h4 className="text-sm font-semibold mb-1">Message</h4>
              <p className="text-sm whitespace-pre-wrap">{selectedMessage?.message}</p>
            </div>
            <div className="text-xs text-muted-foreground">
              Received: {selectedMessage ? formatDate(selectedMessage.createdAt) : ""}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AdminMessages;
