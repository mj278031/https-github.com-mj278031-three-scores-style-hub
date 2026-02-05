import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Gift, Mail, TrendingUp, Users } from "lucide-react";

interface AdminStatsProps {
  stats: any;
}

const AdminStats = ({ stats }: AdminStatsProps) => {
  if (!stats) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const statCards = [
    {
      title: "Total Raised",
      value: formatCurrency(stats.totalRaised || 0),
      description: `${stats.totalDonations || 0} donations`,
      icon: DollarSign,
      className: "text-green-600",
    },
    {
      title: "Recent Donations (7 days)",
      value: formatCurrency(stats.recentDonations?.amount || 0),
      description: `${stats.recentDonations?.count || 0} donations`,
      icon: TrendingUp,
      className: "text-blue-600",
    },
    {
      title: "Active Projects",
      value: stats.activeProjects || 0,
      description: `${stats.totalProjects || 0} total projects`,
      icon: Gift,
      className: "text-purple-600",
    },
    {
      title: "Unread Messages",
      value: stats.unreadMessages || 0,
      description: `${stats.totalMessages || 0} total messages`,
      icon: Mail,
      className: "text-orange-600",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-display">{stat.title}</CardTitle>
              <Icon className={`h-4 w-4 ${stat.className}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-display">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1 font-sans">{stat.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default AdminStats;
