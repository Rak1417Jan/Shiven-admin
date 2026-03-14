"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { mockAstrologers } from "@/data/mock";
import { mockBookings } from "@/data/mock";
import { StatusBadge } from "@/components/shared/StatusBadge";

export default function AstrologerDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const astrologer = mockAstrologers.find((a) => a.id === id);
  if (!id || !astrologer) {
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground">Astrologer not found.</p>
        <Button asChild variant="outline">
          <Link href="/users/providers/astrologers">Back to Astrologers</Link>
        </Button>
      </div>
    );
  }

  const bookings = mockBookings.filter((b) => b.astrologerName === astrologer.name).slice(0, 20);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/users/providers/astrologers" className="text-sm text-primary hover:underline">
            ← Astrologers
          </Link>
          <h2 className="font-heading text-2xl font-bold tracking-tight mt-1">
            {astrologer.name}
          </h2>
          <StatusBadge status={astrologer.status} className="mt-2" />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => toast.success("Approved (demo)")}>Approve</Button>
          <Button variant="destructive" onClick={() => toast.error("Suspended (demo)")}>
            Suspend
          </Button>
          <Button variant="outline" onClick={() => toast.info("Rejected (demo)")}>
            Reject
          </Button>
          <Button variant="outline" onClick={() => toast.info("Message sent (demo)")}>
            Send Message
          </Button>
          <Button variant="outline" onClick={() => toast.info("Payout initiated (demo)")}>
            Force Payout
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p><span className="text-muted-foreground">Phone:</span> {astrologer.phone}</p>
            <p><span className="text-muted-foreground">Email:</span> {astrologer.email}</p>
            <p><span className="text-muted-foreground">Location:</span> {astrologer.location}</p>
            <p><span className="text-muted-foreground">Experience:</span> {astrologer.experience} years</p>
            <p><span className="text-muted-foreground">KYC:</span> {astrologer.kycVerified ? "Verified" : "Pending"}</p>
            <p><span className="text-muted-foreground">Specializations:</span> {astrologer.specializations.join(", ")}</p>
            <p><span className="text-muted-foreground">Languages:</span> {astrologer.languages.join(", ")}</p>
            <p className="pt-2">{astrologer.bio}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>Total bookings: <strong>{astrologer.totalBookings}</strong></p>
            <p>Rating: <strong>{astrologer.rating} ⭐</strong></p>
            <p>Revenue generated: <strong>₹{(astrologer.totalBookings * 600).toLocaleString()}</strong></p>
            <p>Platform commission: <strong>₹{(astrologer.totalBookings * 120).toLocaleString()}</strong></p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Commission rate override</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex max-w-xs gap-2">
            <div className="flex-1">
              <Label htmlFor="commission">Commission %</Label>
              <Input id="commission" type="number" defaultValue={20} />
            </div>
            <Button className="self-end" onClick={() => toast.success("Saved (demo)")}>
              Save
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Booking history (last 20)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="pb-2 text-left font-medium">ID</th>
                  <th className="pb-2 text-left font-medium">Customer</th>
                  <th className="pb-2 text-left font-medium">Service</th>
                  <th className="pb-2 text-left font-medium">Date</th>
                  <th className="pb-2 text-right font-medium">Amount</th>
                  <th className="pb-2 text-left font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id} className="border-b last:border-0">
                    <td className="py-2">{b.id}</td>
                    <td className="py-2">{b.customerName}</td>
                    <td className="py-2">{b.service}</td>
                    <td className="py-2">{b.dateTime}</td>
                    <td className="py-2 text-right">₹{b.amount}</td>
                    <td className="py-2"><StatusBadge status={b.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {bookings.length === 0 && (
            <p className="py-4 text-center text-muted-foreground">No bookings yet.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No reviews to show. (Static demo)</p>
        </CardContent>
      </Card>
    </div>
  );
}
