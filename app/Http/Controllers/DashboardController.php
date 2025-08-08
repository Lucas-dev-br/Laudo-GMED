<?php

namespace App\Http\Controllers;

use App\Models\FileContec;
use App\Models\Company;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function companyDashboard(Company $company)
    {
        $companyId = $company->id;
        
        // Períodos para comparação
        $currentMonth = Carbon::now()->startOfMonth();
        $lastMonth = Carbon::now()->subMonth()->startOfMonth();
        $currentDay = Carbon::today();
        $lastDay = Carbon::yesterday();
        
        $currentMonthExams = FileContec::where('company_id', $companyId)
            ->whereBetween('created_at', [$currentMonth, Carbon::now()])->count();
        $lastMonthExams = FileContec::where('company_id', $companyId)
            ->whereBetween('created_at', [$lastMonth, $currentMonth])->count();
        
        $currentDayExams = FileContec::where('company_id', $companyId)
            ->whereDate('created_at', $currentDay)->count();
        $lastDayExams = FileContec::where('company_id', $companyId)
            ->whereDate('created_at', $lastDay)->count();
        
        $currentPending = FileContec::where('company_id', $companyId)
            ->where('status', 'pending')->count();
        $lastMonthPending = FileContec::where('company_id', $companyId)
            ->where('status', 'pending')
            ->whereBetween('created_at', [$lastMonth, $currentMonth])->count();
        
        $currentCompleted = FileContec::where('company_id', $companyId)
            ->where('status', 'completed')->count();
        $lastMonthCompleted = FileContec::where('company_id', $companyId)
            ->where('status', 'completed')
            ->whereBetween('created_at', [$lastMonth, $currentMonth])->count();
        
        // Cálculo das porcentagens
        $calculatePercentage = function($current, $previous) {
            if ($previous == 0) {
                return $current > 0 ? 100 : 0;
            }
            return round((($current - $previous) / $previous) * 100, 1);
        };
        
        $metrics = [
            'total_exams' => [
                'value' => FileContec::where('company_id', $companyId)->count(),
                'percentage' => $calculatePercentage($currentMonthExams, $lastMonthExams),
                'trend' => $currentMonthExams > $lastMonthExams ? 'up' : 'down'
            ],
            'today_exams' => [
                'value' => $currentDayExams,
                'percentage' => $calculatePercentage($currentDayExams, $lastDayExams),
                'trend' => $currentDayExams > $lastDayExams ? 'up' : 'down'
            ],
            'pending_exams' => [
                'value' => $currentPending,
                'percentage' => $calculatePercentage($currentPending, $lastMonthPending),
                'trend' => $currentPending > $lastMonthPending ? 'up' : 'down'
            ],
            'completed_exams' => [
                'value' => $currentCompleted,
                'percentage' => $calculatePercentage($currentCompleted, $lastMonthCompleted),
                'trend' => $currentCompleted > $lastMonthCompleted ? 'up' : 'down'
            ],
        ];

        // Exames recentes
        $recentExams = FileContec::where('company_id', $companyId)
            ->with(['user', 'doctor'])
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        // Exames urgentes
        $urgentExams = FileContec::where('company_id', $companyId)
            ->where(function($query) {
                $query->where('exam_description', 'like', '%urgente%')
                      ->orWhere('exam_description', 'like', '%emergência%')
                      ->orWhere('exam_description', 'like', '%emergencia%');
            })
            ->where('status', '!=', 'completed')
            ->with(['user', 'doctor'])
            ->orderBy('created_at', 'desc')
            ->limit(3)
            ->get();

        return Inertia::render('Company/Dashboard', [
            'company' => $company,
            'metrics' => $metrics,
            'recentExams' => $recentExams,
            'urgentExams' => $urgentExams,
        ]);
    }
}