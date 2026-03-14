"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function OnlineCoursesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Online Courses
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage and create structured online courses for users.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Vedic Astrology Masterclass</CardTitle>
            <CardDescription>Comprehensive course for aspiring astrologers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="course1Title">Course Title</Label>
              <Input id="course1Title" defaultValue="Vedic Astrology Masterclass" />
            </div>
            <div>
              <Label htmlFor="course1Description">Description</Label>
              <Textarea id="course1Description" rows={5} defaultValue="Learn the fundamentals and advanced techniques of Vedic astrology..." />
            </div>
            <Button>Edit Course</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>DIY Home Repair Course</CardTitle>
            <CardDescription>Practical course for basic home maintenance.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="course2Title">Course Title</Label>
              <Input id="course2Title" defaultValue="DIY Home Repair Course" />
            </div>
            <div>
              <Label htmlFor="course2Description">Description</Label>
              <Textarea id="course2Description" rows={5} defaultValue="A hands-on guide to fixing common household issues..." />
            </div>
            <Button>Edit Course</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Create New Course</CardTitle>
            <CardDescription>Add a new online course to the platform.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="newCourseTitle">Course Title</Label>
              <Input id="newCourseTitle" placeholder="e.g., Advanced Vastu Principles" />
            </div>
            <div>
              <Label htmlFor="newCourseCategory">Category</Label>
              <Input id="newCourseCategory" placeholder="e.g., Astrology, Handyman" />
            </div>
            <Button>Create Course</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
