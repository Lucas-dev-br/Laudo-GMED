<?php

namespace App\Http\Controllers;

use App\Models\FileContec;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Http\Requests\StoreFileContecRequest;
use \App\Services\FileContecService;

class FileController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = Auth::user();

        $files = FileContec::with(['company', 'user', 'doctor'])
            ->where('company_id', $user->company_id) // <-- Filtro de segurança
            ->get();

        return Inertia::render('Post/Index', [
            'returnFiles' => $files->toArray(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Post/Create');
    }

    /**
     * Store a newly created resource in storage.
     */

    public function store(StoreFileContecRequest $request, FileContecService $fileService)
    {
        $file = $request->file('file_sent');
        $fileRecord = $fileService->storeFile($request->validated(), $file);

        return response()->json([
            'success' => true,
            'message' => 'Arquivo enviado com sucesso!',
            'file_path' => asset('storage/' . $fileRecord->file_sent),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(FileContec $post)
    {
        return Inertia::render('Post/Show', [
            'post' => $post->load(['company', 'user', 'doctor', 'updatedBy']),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(FileContec $post)
    {
        return Inertia::render('Post/Edit', [
            'post' => $post,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, FileContec $post)
    {
        $request->validate([
            'title' => 'required|string|max:191',
            'content' => 'required|string',
            'status' => 'nullable|string|max:50',
            'repeat_exam' => 'nullable|in:YES,NO',
            'repeat_description' => 'nullable|string',
            'patient_name' => 'required|string|max:191',
            'exam_description' => 'nullable|string',
            // 'file_sent' pode ser opcional no update, trate conforme sua regra
        ]);

        $post->update([
            'title' => $request->input('title'),
            'content' => $request->input('content'),
            'status' => $request->input('status', $post->status),
            'repeat_exam' => $request->input('repeat_exam', $post->repeat_exam),
            'repeat_description' => $request->input('repeat_description', $post->repeat_description),
            'patient_name' => $request->input('patient_name'),
            'exam_description' => $request->input('exam_description'),
            'updated_by' => Auth::id(),
        ]);

        return redirect()
            ->route('UploadFile.index', ['company' => $request->input('company_id')])
            ->with('success', 'Post atualizado com sucesso!');
    }

    /**
     * Remove the specified resource from storage (soft delete).
     */
    public function destroy(FileContec $post)
    {
        // Implementação de exclusão lógica
        $post->update([
            'deleted' => true,
            'updated_by' => Auth::id(),
        ]);

        return redirect()
            ->route('UploadFile.index')
            ->with('success', 'Post deletado (ocultado) com sucesso!');
    }
}
