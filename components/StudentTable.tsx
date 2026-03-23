'use client';

import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StudentRow } from './StudentRow';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface Student {
  _id: string;
  name: string;
  studentId: string;
  email: string;
  phoneNumber?: string;
  createdAt: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

interface StudentTableProps {
  refreshTrigger: number;
}

export function StudentTable({ refreshTrigger }: StudentTableProps) {
  const [students, setStudents] = useState<Student[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });
  const [loading, setLoading] = useState(false);

  const fetchStudents = useCallback(async (page: number = 1) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `/api/students?page=${page}&limit=${pagination.limit}`
      );
      if (response.data.success) {
        setStudents(response.data.data);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  }, [pagination.limit]);

  useEffect(() => {
    fetchStudents(1);
  }, [refreshTrigger, fetchStudents]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.pages) {
      fetchStudents(newPage);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-primary/20 overflow-hidden bg-white dark:bg-card shadow-md">
        <Table>
          <TableHeader>
            <TableRow className="bg-gradient-to-r from-primary/5 to-accent/5 hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10">
              <TableHead className="w-12"></TableHead>
              <TableHead className="text-yellow-500 font-bold">Name</TableHead>
              <TableHead className="text-primary font-bold hidden sm:table-cell">Student ID</TableHead>
              <TableHead className="text-primary font-bold hidden md:table-cell">Email</TableHead>
              <TableHead className="text-primary font-bold hidden lg:table-cell">Phone</TableHead>
              <TableHead className="text-primary font-bold hidden sm:table-cell">Total</TableHead>
              <TableHead className="text-primary font-bold hidden sm:table-cell">Avg</TableHead>
              <TableHead className="text-primary font-bold hidden sm:table-cell">Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                  <TableCell className="hidden sm:table-cell"><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-40" /></TableCell>
                  <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-24" /></TableCell>
                  <TableCell className="hidden sm:table-cell"><Skeleton className="h-4 w-12" /></TableCell>
                  <TableCell className="hidden sm:table-cell"><Skeleton className="h-4 w-12" /></TableCell>
                  <TableCell className="hidden sm:table-cell"><Skeleton className="h-4 w-20" /></TableCell>
                </TableRow>
              ))
            ) : students.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-12 text-muted-foreground">
                  <div className="space-y-2">
                    <p className="text-lg font-medium">No students found</p>
                    <p className="text-sm">Add your first student to get started</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              students.map((student) => (
                <StudentRow
                  key={student._id}
                  student={student}
                  onMarksUpdated={() => fetchStudents(pagination.page)}
                />
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {pagination.total > 0 && (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 px-2">
          <p className="text-sm text-muted-foreground">
            Showing {(pagination.page - 1) * pagination.limit + 1} to{' '}
            {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
            {pagination.total} students
          </p>
          <div className="flex flex-wrap gap-2 justify-start md:justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <div className="flex items-center gap-1 flex-wrap">
              {pagination.pages <= 5 ? (
                Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={page === pagination.page ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handlePageChange(page)}
                    className={
                      page === pagination.page
                        ? 'bg-primary hover:bg-primary/90 text-white'
                        : ''
                    }
                  >
                    {page}
                  </Button>
                ))
              ) : (
                <>
                  {[1, pagination.page, pagination.pages].map((page, idx, arr) => {
                    if (idx > 0 && arr[idx - 1] === arr[idx] - 1) return null;
                    return (
                      <div key={page}>
                        {idx > 0 && arr[idx - 1] !== arr[idx] - 1 && (
                          <span className="px-2 text-muted-foreground">...</span>
                        )}
                        <Button
                          variant={page === pagination.page ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => handlePageChange(page)}
                          className={
                            page === pagination.page
                              ? 'bg-primary hover:bg-primary/90 text-white'
                              : ''
                          }
                        >
                          {page}
                        </Button>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page === pagination.pages}
              className="gap-2"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
