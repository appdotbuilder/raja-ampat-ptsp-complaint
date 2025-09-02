<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateComplaintRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->user()->isAdmin();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'permit_type' => 'required|string|max:255',
            'permit_number' => 'required|string|max:255',
            'problem_description' => 'required|string|max:2000',
            'reporter_name' => 'required|string|max:255',
            'contact_phone' => 'required|string|max:20',
            'contact_email' => 'required|email|max:255',
            'document_attachments' => 'nullable|array',
            'document_attachments.*' => 'string|max:255',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'permit_type.required' => 'Permit type is required.',
            'permit_number.required' => 'Permit number is required.',
            'problem_description.required' => 'Problem description is required.',
            'problem_description.max' => 'Problem description cannot exceed 2000 characters.',
            'reporter_name.required' => 'Reporter name is required.',
            'contact_phone.required' => 'Contact phone is required.',
            'contact_email.required' => 'Contact email is required.',
            'contact_email.email' => 'Please provide a valid email address.',
        ];
    }
}