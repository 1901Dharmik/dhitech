'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { AddStudentForm } from '@/components/AddStudentForm';
import { StudentTable } from '@/components/StudentTable';
import { GraduationCap, Users, TrendingUp, BookOpen } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [stats, setStats] = useState({ totalStudents: 0, classAverage: 0, totalMarks: 0 });
  const [loadingStats, setLoadingStats] = useState(false);

  const fetchStats = async () => {
    setLoadingStats(true);
    try {
      const studentsRes = await axios.get('/api/students?limit=1000&page=1');
      const marksRes = await axios.get('/api/marks?limit=10000&page=1');

      const totalStudents = studentsRes.data.pagination?.total || 0;
      const totalMarksRecords = marksRes.data.pagination?.total || 0;
      
      let classAverage = 0;
      if (marksRes.data.data && marksRes.data.data.length > 0) {
        const avgMarks = marksRes.data.data.reduce((sum: number, mark: any) => sum + mark.marks, 0);
        classAverage = Math.round((avgMarks / marksRes.data.data.length) * 100) / 100;
      }

      setStats({
        totalStudents,
        classAverage,
        totalMarks: totalMarksRecords
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [refreshTrigger]);

  const handleStudentAdded = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <main className="min-h-screen bg-background" >
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-card border-b border-primary/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                  Student Management System
                </h1>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">
                  Manage student information and academic performance
                </p>
              </div>
            </div>
            <div className="w-full sm:w-auto">
              <AddStudentForm onStudentAdded={handleStudentAdded} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/40 dark:to-blue-900/40 rounded-lg border border-primary/30 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Total Students</p>
                  {loadingStats ? (
                    <Skeleton className="h-9 w-16 mb-2" />
                  ) : (
                    <p className="text-3xl font-bold text-primary">{stats.totalStudents}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-2">Enrolled in system</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/40 dark:to-blue-900/40 rounded-lg border border-primary/30 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Class Average</p>
                  {loadingStats ? (
                    <Skeleton className="h-9 w-16 mb-2" />
                  ) : (
                    <p className="text-3xl font-bold text-primary">{stats.classAverage.toFixed(1)}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-2">Out of 100 marks</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/40 dark:to-blue-900/40 rounded-lg border border-primary/30 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Total Records</p>
                  {loadingStats ? (
                    <Skeleton className="h-9 w-16 mb-2" />
                  ) : (
                    <p className="text-3xl font-bold text-primary">{stats.totalMarks}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-2">Marks entries</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>
          </div>

          {/* Students Table */}
          <StudentTable refreshTrigger={refreshTrigger} />
        </div>
      </div>
    </main>
  );
}
