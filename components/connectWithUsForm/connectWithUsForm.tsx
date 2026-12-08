'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import ContactThreeD from '../transition/ContactThreeD';



export default function ConnectWithUsForm() {
    const [loading, setLoading] = useState(false);
    const [responseMessage, setResponseMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const router = useRouter();

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (loading) return;

        setLoading(true);
        setResponseMessage('');
        setIsSuccess(false);

        const form = event.currentTarget;
        const formData = new FormData(form);

        const formValues = {
            fullName: formData.get('fullName')?.toString() || '',
            phoneNumber: formData.get('phoneNumber')?.toString() || '',
            email: formData.get('email')?.toString() || '',
            subject: formData.get('subject')?.toString() || '',
            message: formData.get('message')?.toString() || '',
        };

        try {
            const response = await fetch('/api/google-sheets', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formValues),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Something went wrong');
            }

            setIsSuccess(true);
            setResponseMessage('Form submitted successfully!');

            form.reset();

            // Redirect directly to Thank You page.
            router.push('/thank-you');

        } catch (error) {
            setIsSuccess(false);

            setResponseMessage(
                error instanceof Error
                    ? error.message
                    : 'Something went wrong. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bs-form">
            <form
                className="wpcf7-form"
                onSubmit={handleSubmit}
            >
                <div className="form-grid">
                    <div className="form-group">
                        <p>
                            <label>Name</label>
                            <br />
                            <span className="wpcf7-form-control-wrap">
                                <input
                                    type="text"
                                    name="fullName"
                                    className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required"
                                    placeholder="Enter Name"
                                    minLength={3}
                                    maxLength={400}
                                    required
                                />
                            </span>
                        </p>
                       
                    </div>

                    <div className="form-group">
                        <p>
                            <label>Phone Number</label>
                            <br />
                            <span className="wpcf7-form-control-wrap">
                                <input
                                    type="tel"
                                    name="phoneNumber"
                                    className="wpcf7-form-control wpcf7-tel wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-tel"
                                    placeholder="Phone Number"
                                    minLength={10}
                                    maxLength={10}
                                    pattern="[0-9]{10}"
                                    required
                                />
                            </span>
                        </p>
                    </div>

                    <div className="form-group">
                        <p>
                            <label>Email Address</label>
                            <br />
                            <span className="wpcf7-form-control-wrap">
                                <input
                                    type="email"
                                    name="email"
                                    className="wpcf7-form-control wpcf7-email wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-email"
                                    placeholder="Enter Email Address"
                                    maxLength={400}
                                    required
                                />
                            </span>
                        </p>
                    </div>

                    <div className="form-group">
                        <p>
                            <label>Subject</label>
                            <br />
                            <span className="wpcf7-form-control-wrap">
                                <input
                                    type="text"
                                    name="subject"
                                    className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required"
                                    placeholder="Enter Subject"
                                    maxLength={400}
                                    required
                                />
                            </span>
                        </p>
                    </div>
                </div>

                <div className="form-group full">
                    <p>
                        <label>Message</label>
                        <br />
                        <span className="wpcf7-form-control-wrap">
                            <textarea
                                name="message"
                                cols={40}
                                rows={2}
                                maxLength={2000}
                                className="wpcf7-form-control wpcf7-textarea"
                                placeholder="Type here..."
                            />
                        </span>
                    </p>
                </div>

                <div className="form-submit">
                    <p>
                        <button
                            type="submit"
                            className="btn btn-solid"
                            disabled={loading}
                            data-aos-offset="100"
                            data-aos="fade-in"
                            data-aos-duration="800"
                            data-aos-delay="200"
                        >
                            {loading ? 'Sending...' : 'Send message'}
                        </button>
                    </p>
                </div>

                {responseMessage && (
                    <div
                        className="wpcf7-response-output"
                        role="alert"
                        aria-live="polite"
                        data-status={isSuccess ? 'success' : 'error'}
                    >
                        {responseMessage}
                    </div>
                )}
            </form>
        </div>
    );
}