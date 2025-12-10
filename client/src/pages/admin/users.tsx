import { AdminLayout } from "@/components/admin-layout";
import { useStore } from "@/lib/store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Ban, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminUsersPage() {
  const { users, adminDeleteUser, adminToggleBlockUser } = useStore();

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
           <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
           <p className="text-muted-foreground">Manage system users, roles, and access.</p>
        </div>

        <Card>
           <CardHeader>
              <CardTitle>All Users</CardTitle>
           </CardHeader>
           <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                         {user.isBlocked ? (
                             <Badge variant="destructive">Blocked</Badge>
                         ) : (
                             <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">Active</Badge>
                         )}
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        {user.role !== 'admin' && (
                           <>
                             <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={() => adminToggleBlockUser(user.id)}
                                title={user.isBlocked ? "Unblock" : "Block"}
                             >
                                {user.isBlocked ? <CheckCircle className="h-4 w-4 text-green-600" /> : <Ban className="h-4 w-4 text-orange-600" />}
                             </Button>
                             <Button 
                                variant="destructive" 
                                size="sm" 
                                onClick={() => adminDeleteUser(user.id)}
                             >
                                <Trash2 className="h-4 w-4" />
                             </Button>
                           </>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
           </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
