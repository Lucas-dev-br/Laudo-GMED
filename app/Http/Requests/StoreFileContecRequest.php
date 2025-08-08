<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreFileContecRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
             'file_sent' => [
                'required',
                'file',
                'max:102400', // max 100MB
                function ($attribute, $value, $fail) {
                    if ($value) {
                        $extension = strtolower($value->getClientOriginalExtension());
                        if (!in_array($extension, ['ecgdat', 'pdf'])) {
                            $fail('O arquivo enviado deve ser do tipo .ecgdat ou .pdf.');
                        }
                    }
                },
            ],
            'file_type' => 'required|string|max:50',
            'status' => 'nullable|string|max:50',
            'repeat_exam' => 'nullable|in:YES,NO',
            'repeat_description' => 'nullable|string',
            // 'patient_name' será extraído do nome do arquivo
            'exam_description' => 'nullable|string',
        ];
    }
}
