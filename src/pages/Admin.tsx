import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Package, Users, DollarSign, Activity } from 'lucide-react';

export function Admin() {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black">Admin Dashboard</h1>
        <Badge variant="outline" className="border-primary text-primary neon-text">v1.2.0-beta</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue (Month)</CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">₱45,231.89</div>
            <p className="text-xs text-primary neon-text mt-1">+20.1% from last month</p>
          </CardContent>
        </Card>
        
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">New Orders</CardTitle>
            <Package className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">+124</div>
            <p className="text-xs text-muted-foreground mt-1">12 pending designs</p>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Customers</CardTitle>
            <Users className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">1,245</div>
            <p className="text-xs text-muted-foreground mt-1">45 new signups today</p>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Site Activity</CardTitle>
            <Activity className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">573</div>
            <p className="text-xs text-muted-foreground mt-1">Users online right now</p>
          </CardContent>
        </Card>
      </div>

      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
              <tr>
                 <th className="px-4 py-3">Order ID</th>
                 <th className="px-4 py-3">Customer</th>
                 <th className="px-4 py-3">Product</th>
                 <th className="px-4 py-3">Status</th>
                 <th className="px-4 py-3">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { id: '#STK-1049', customer: 'john@example.com', product: 'Die-Cut (500x)', status: 'Pending Print', amount: '₱1,250' },
                { id: '#STK-1048', customer: 'maria@example.com', product: 'Holographic (200x)', status: 'Designing', amount: '₱1,000' },
                { id: '#STK-1047', customer: 'carlos@example.com', product: 'GCash Signage (5x)', status: 'Shipped', amount: '₱425' },
              ].map(o => (
                <tr key={o.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-4 font-mono text-primary">{o.id}</td>
                  <td className="px-4 py-4">{o.customer}</td>
                  <td className="px-4 py-4">{o.product}</td>
                  <td className="px-4 py-4">
                    <Badge variant={o.status === 'Shipped' ? 'default' : 'secondary'}>{o.status}</Badge>
                  </td>
                  <td className="px-4 py-4 font-mono font-medium">{o.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
