import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { api, auth } from "@/lib/api";
import { LogOut, DollarSign, Gift, Mail, FileText, Plus, Edit, Trash2, Eye } from "lucide-react";
import AdminDonations from "@/components/admin/AdminDonations";
import AdminProjects from "@/components/admin/AdminProjects";
import AdminMessages from "@/components/admin/AdminMessages";
import AdminStats from "@/components/admin/AdminStats";

const AdminDashboard = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await api.getDetailedStats();
      setStats(data);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load stats",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    auth.removeToken();
    navigate("/admin/login");
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    });
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="border-b">
        <div className="section-container py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold font-display">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground font-sans">Tiny Step Big Dream Foundation</p>
          </div>
          <Button onClick={handleLogout} variant="outline" size="sm">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <div className="section-container py-8">
        <AdminStats stats={stats} />

        <Tabs defaultValue="donations" className="mt-8">
          <TabsList>
            <TabsTrigger value="donations">
              <DollarSign className="w-4 h-4 mr-2" />
              Donations
            </TabsTrigger>
            <TabsTrigger value="projects">
              <Gift className="w-4 h-4 mr-2" />
              Projects
            </TabsTrigger>
            <TabsTrigger value="messages">
              <Mail className="w-4 h-4 mr-2" />
              Messages
            </TabsTrigger>
          </TabsList>

          <TabsContent value="donations" className="mt-6">
            <AdminDonations onUpdate={loadStats} />
          </TabsContent>

          <TabsContent value="projects" className="mt-6">
            <AdminProjects onUpdate={loadStats} />
          </TabsContent>

          <TabsContent value="messages" className="mt-6">
            <AdminMessages onUpdate={loadStats} />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
};

export default AdminDashboard;
