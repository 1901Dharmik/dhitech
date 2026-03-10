'use client';

import { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Plus } from 'lucide-react';

interface AddStudentFormProps {
  onStudentAdded: () => void;
}

export function AddStudentForm({ onStudentAdded }: AddStudentFormProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    email: '',
    phoneNumber: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('/api/students', formData);

      if (response.data.success) {
        toast.success('Student added successfully!');
        setFormData({
          name: '',
          studentId: '',
          email: '',
          phoneNumber: '',
        });
        setOpen(false);
        onStudentAdded();
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message || 'Error adding student. Please try again.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen} >
      <SheetTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-white w-full sm:w-auto gap-2 shadow-md">
          <Plus className="h-4 w-4" />
          Add Student
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col p-0">
        <SheetHeader className="px-6 py-4 border-b">
          <SheetTitle className="text-2xl">Add New Student</SheetTitle>
          <SheetDescription>
            Enter the student details below to add them to the system.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
            <div>
              <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="mt-1.5 border-primary/20 focus:border-primary focus:ring-primary/30"
              />
            </div>
            <div>
              <Label htmlFor="studentId" className="text-sm font-medium">Student ID</Label>
              <Input
                id="studentId"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                placeholder="STU001"
                required
                className="mt-1.5 border-primary/20 focus:border-primary focus:ring-primary/30"
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                className="mt-1.5 border-primary/20 focus:border-primary focus:ring-primary/30"
              />
            </div>
            <div>
              <Label htmlFor="phoneNumber" className="text-sm font-medium">Phone Number</Label>
              <Input
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="+1234567890"
                className="mt-1.5 border-primary/20 focus:border-primary focus:ring-primary/30"
              />
              <p className="text-xs text-muted-foreground mt-1">Optional field</p>
            </div>
          </div>
          <div className="px-6 py-4 border-t bg-background">
            <Button 
              type="submit" 
              disabled={loading} 
              className="w-full bg-primary hover:bg-primary/90 text-white font-medium"
            >
              {loading ? 'Adding Student...' : 'Add Student'}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
