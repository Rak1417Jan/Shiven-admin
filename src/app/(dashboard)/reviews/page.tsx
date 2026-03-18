"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useAuthStore } from "@/store/auth";
import { listReviews, updateReview } from "@/lib/api/admin/reviews";
import { listFeedback } from "@/lib/api/admin/feedback";

type ReviewRow = { id: string; customer: string; subscriber: string; platform: string; rating: number; review: string; date: string; status: string; hidden?: boolean };
type FeedbackRow = { id: string; type: string; message: string; status: string; date: string };

export default function ReviewsPage() {
  const { token } = useAuthStore();
  const [reviews, setReviews] = useState<ReviewRow[]>([]);
  const [feedback, setFeedback] = useState<FeedbackRow[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  const loadReviews = async () => {
    if (!token) return;
    setReviewsLoading(true);
    const res = await listReviews(token, { limit: 100 });
    if (res.success && res.data) {
      const d = res.data as { items?: any[]; reviews?: any[] };
      const list = d.items ?? d.reviews ?? [];
      setReviews(
        list.map((r: any) => ({
          id: r.id ?? r.reviewId ?? "",
          customer: r.userId ?? "—",
          subscriber: r.subscriberId ?? "—",
          platform: r.platform ?? "—",
          rating: r.rating ?? 0,
          review: r.comment ?? r.review ?? "—",
          date: r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
          status: r.hidden ? "Hidden" : (r.flags ? "Flagged" : "Published"),
          hidden: r.hidden,
        })),
      );
    } else {
      setReviews([]);
    }
    setReviewsLoading(false);
  };

  const loadFeedback = async () => {
    if (!token) return;
    setFeedbackLoading(true);
    const res = await listFeedback(token, { limit: 100 });
    if (res.success && res.data) {
      const d = res.data as { items?: any[]; feedback?: any[] };
      const list = d.items ?? d.feedback ?? [];
      setFeedback(
        list.map((f: any) => ({
          id: f.id ?? f.feedbackId ?? "",
          type: f.type ?? "Customer",
          message: f.message ?? f.subject ?? "—",
          status: f.status ?? "New",
          date: f.createdAt ? new Date(f.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
        })),
      );
    } else {
      setFeedback([]);
    }
    setFeedbackLoading(false);
  };

  useEffect(() => {
    if (token) {
      loadReviews();
      loadFeedback();
    }
  }, [token]);

  const handleFlagReview = async (reviewId: string) => {
    if (!token) return;
    const res = await updateReview(token, reviewId, { flags: "flagged" });
    if (res.success) {
      toast.success("Review flagged.");
      loadReviews();
    } else {
      toast.error((res as any).error?.message ?? "Failed.");
    }
  };

  const handleHideReview = async (reviewId: string) => {
    if (!token) return;
    const res = await updateReview(token, reviewId, { hidden: true });
    if (res.success) {
      toast.success("Review hidden.");
      loadReviews();
    } else {
      toast.error((res as any).error?.message ?? "Failed.");
    }
  };

  const handleUnhideReview = async (reviewId: string) => {
    if (!token) return;
    const res = await updateReview(token, reviewId, { hidden: false });
    if (res.success) {
      toast.success("Review published.");
      loadReviews();
    } else {
      toast.error((res as any).error?.message ?? "Failed.");
    }
  };

  const totalReviews = reviews.length;
  const avgRating = totalReviews ? reviews.reduce((s, r) => s + r.rating, 0) / totalReviews : 0;
  const fiveStar = reviews.filter((r) => r.rating === 5).length;
  const flagged = reviews.filter((r) => r.status === "Flagged").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reviews & Feedback Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Star Rating, Review, Feedback" },
        ]}
      />

      <div className="grid gap-4 md:grid-cols-5 text-xs">
        {[
          { label: "Total Reviews", value: totalReviews.toLocaleString() },
          { label: "Avg. Rating", value: avgRating ? `${avgRating.toFixed(1)}/5` : "—" },
          { label: "5-Star Reviews", value: totalReviews ? `${fiveStar} (${Math.round((fiveStar / totalReviews) * 100)}%)` : "—" },
          { label: "Flagged Reviews", value: `${flagged}` },
          { label: "Pending Moderation", value: "—" },
        ].map((m) => (
          <Card key={m.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-[11px] font-medium text-muted-foreground">{m.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-semibold text-foreground">{m.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="reviews">
        <TabsList className="grid w-full grid-cols-4 text-[11px]">
          <TabsTrigger value="reviews">All Reviews</TabsTrigger>
          <TabsTrigger value="flagged">Flagged Reviews</TabsTrigger>
          <TabsTrigger value="moderation">Pending Moderation</TabsTrigger>
          <TabsTrigger value="feedback">Customer Feedback</TabsTrigger>
        </TabsList>
        <TabsContent value="reviews" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              {reviewsLoading && <p className="p-3 text-muted-foreground text-xs">Loading…</p>}
              <div className="overflow-x-auto">
                <table className="w-full border-separate border-spacing-y-1 text-xs">
                  <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">ID</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Customer</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Subscriber</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Rating</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Review</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
                      <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reviews.map((r) => (
                      <tr key={r.id} className="bg-white shadow-sm">
                        <td className="rounded-l-md px-3 py-2 text-muted-foreground">{r.id}</td>
                        <td className="px-3 py-2 text-muted-foreground">{r.customer}</td>
                        <td className="px-3 py-2 text-muted-foreground">{r.subscriber}</td>
                        <td className="px-3 py-2 text-muted-foreground">{r.platform}</td>
                        <td className="px-3 py-2 text-muted-foreground">{r.rating} ★</td>
                        <td className="px-3 py-2 text-muted-foreground max-w-[120px] truncate">{r.review}</td>
                        <td className="px-3 py-2 text-muted-foreground">{r.date}</td>
                        <td className="px-3 py-2"><StatusBadge status={r.status} /></td>
                        <td className="rounded-r-md px-3 py-2">
                          <div className="flex gap-1">
                            {r.status !== "Flagged" && (
                              <Button size="xs" variant="outline" onClick={() => handleFlagReview(r.id)}>Flag</Button>
                            )}
                            {!r.hidden && (
                              <Button size="xs" variant="outline" onClick={() => handleHideReview(r.id)}>Hide</Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                    {reviews.length === 0 && !reviewsLoading && (
                      <tr><td colSpan={9} className="px-3 py-4 text-center text-muted-foreground">No reviews.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="flagged" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full border-separate border-spacing-y-1 text-xs">
                  <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">ID</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Rating</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Review</th>
                      <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reviews.filter((r) => r.status === "Flagged").map((r) => (
                      <tr key={r.id} className="bg-white shadow-sm">
                        <td className="rounded-l-md px-3 py-2 text-muted-foreground">{r.id}</td>
                        <td className="px-3 py-2">{r.rating} ★</td>
                        <td className="px-3 py-2 max-w-[200px] truncate">{r.review}</td>
                        <td className="rounded-r-md px-3 py-2">{r.date}</td>
                      </tr>
                    ))}
                    {reviews.filter((r) => r.status === "Flagged").length === 0 && (
                      <tr><td colSpan={4} className="px-3 py-4 text-center text-muted-foreground">No flagged reviews.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="moderation" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full border-separate border-spacing-y-1 text-xs">
                  <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">ID</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Customer</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Rating</th>
                      <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reviews
                      .filter((r) => r.hidden || r.status === "Hidden")
                      .map((r) => (
                        <tr key={r.id} className="bg-white shadow-sm">
                          <td className="rounded-l-md px-3 py-2 text-muted-foreground">{r.id}</td>
                          <td className="px-3 py-2 text-muted-foreground">{r.customer}</td>
                          <td className="px-3 py-2 text-muted-foreground">{r.platform}</td>
                          <td className="px-3 py-2 text-muted-foreground">{r.rating} ★</td>
                          <td className="rounded-r-md px-3 py-2">
                            <div className="flex flex-wrap gap-1">
                              <Button size="xs" variant="outline" onClick={() => handleUnhideReview(r.id)}>
                                Unhide
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    {reviews.filter((r) => r.hidden || r.status === "Hidden").length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-3 py-4 text-center text-muted-foreground">
                          No hidden reviews.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="feedback" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              {feedbackLoading && <p className="p-3 text-muted-foreground text-xs">Loading…</p>}
              <div className="overflow-x-auto">
                <table className="w-full border-separate border-spacing-y-1 text-xs">
                  <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">ID</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Type</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Message</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
                      <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {feedback.map((f) => (
                      <tr key={f.id} className="bg-white shadow-sm">
                        <td className="rounded-l-md px-3 py-2 text-muted-foreground">{f.id}</td>
                        <td className="px-3 py-2 text-muted-foreground">{f.type}</td>
                        <td className="px-3 py-2 text-muted-foreground max-w-xs truncate">{f.message}</td>
                        <td className="px-3 py-2 text-muted-foreground">{f.date}</td>
                        <td className="rounded-r-md px-3 py-2"><StatusBadge status={f.status} /></td>
                      </tr>
                    ))}
                    {feedback.length === 0 && !feedbackLoading && (
                      <tr><td colSpan={5} className="px-3 py-4 text-center text-muted-foreground">No feedback.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
