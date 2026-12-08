import Link from 'next/link'

export default function ThankYou() {
    return (
        <main className="bs-thank-you">
            <div className="cm-container">
                <div className="thank-you-wrap">
                    <span className="icon-check">
                        ✓
                    </span>

                    <h1>Thank You!</h1>

                    <p>
                        Your message has been submitted successfully.
                        We will get back to you shortly.
                    </p>

                    <Link href="/" className="btn btn-solid">
                        Back to Home
                    </Link>
                </div>
            </div>
        </main>
    );
}