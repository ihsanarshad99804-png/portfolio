const RECIPIENT_EMAIL = 'ihsanarshad99804@gmail.com';

const PROJECT_TYPES = new Set([
    'Website Development',
    'Web Apps Development',
    'Software Development',
    'Mobile App Development',
    'E-commerce Development',
    'Frontend Development',
    'Backend Development',
    'Database Integration',
    'API Integration',
    'Admin Dashboard Development',
    'CRM & ERP Development',
    'Responsive Website Development',
    'Instagram Reels',
    'Facebook Reels',
    'YouTube Shorts',
    'YouTube Video Editing',
    'Promotional Videos',
    'Social Media Videos',
    'Long-form Video Editing',
    'Captions & Subtitles',
    'Trimming & Sequencing',
    'Transitions & Effects',
    'Audio Synchronization',
    'Color Correction',
    'Other'
]);

const BUDGET_RANGES = new Set([
    '',
    'Under $100',
    '$100 – $300',
    '$300 – $500',
    '$500 – $1,000',
    '$1,000 – $2,500',
    '$2,500 – $5,000',
    '$5,000+',
    'Not sure yet'
]);

function sendJson(response, body, status = 200) {
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.statusCode = status;
    response.end(JSON.stringify(body));
}

function cleanText(value, maxLength) {
    return typeof value === 'string'
        ? value.trim().slice(0, maxLength)
        : '';
}

export default async function handler(request, response) {
    if (request.method !== 'POST') {
        response.setHeader('Allow', 'POST');
        return sendJson(response, { error: 'Method not allowed.' }, 405);
    }

    const declaredLength = Number(request.headers['content-length'] || 0);
    if (declaredLength > 12000) {
        return sendJson(response, { error: 'The submitted message is too large.' }, 413);
    }

    let submission = request.body;
    if (typeof submission === 'string') {
        try {
            submission = JSON.parse(submission);
        } catch {
            return sendJson(response, { error: 'Invalid request.' }, 400);
        }
    }

    if (!submission || typeof submission !== 'object' || Array.isArray(submission)) {
        return sendJson(response, { error: 'Invalid request.' }, 400);
    }

    if (Buffer.byteLength(JSON.stringify(submission), 'utf8') > 12000) {
        return sendJson(response, { error: 'The submitted message is too large.' }, 413);
    }

    // Silently accept bot submissions caught by the existing honeypot field.
    if (cleanText(submission.website, 200)) {
        return sendJson(response, { ok: true });
    }

    const name = cleanText(submission.name, 100);
    const email = cleanText(submission.email, 254);
    const projectType = cleanText(submission.projectType, 100);
    const budgetRange = cleanText(submission.budgetRange, 60);
    const projectDetails = cleanText(submission.projectDetails, 5000);

    if (
        name.length < 2 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !PROJECT_TYPES.has(projectType) ||
        !BUDGET_RANGES.has(budgetRange) ||
        projectDetails.length < 20
    ) {
        return sendJson(response, { error: 'Please check the submitted form fields.' }, 400);
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromAddress = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !fromAddress) {
        console.error('[api/contact] Email service configuration is missing.', {
            missingApiKey: !apiKey,
            missingFromAddress: !fromAddress
        });
        return sendJson(response, { error: 'The message service is not configured yet.' }, 503);
    }

    const safeProjectType = projectType.replace(/[\r\n]+/g, ' ');
    const messageText = [
        'Name: ' + name,
        'Email: ' + email,
        'Project type: ' + projectType,
        'Budget range: ' + (budgetRange || 'Not provided'),
        '',
        'Project details:',
        projectDetails
    ].join('\n');

    try {
        const emailResponse = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: 'Bearer ' + apiKey,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from: fromAddress,
                to: [RECIPIENT_EMAIL],
                reply_to: email,
                subject: 'Portfolio project inquiry: ' + safeProjectType,
                text: messageText
            }),
            signal: AbortSignal.timeout(10000)
        });

        if (!emailResponse.ok) {
            const providerBody = await emailResponse.text();
            let providerMessage = 'No provider error details were returned.';

            try {
                const providerError = JSON.parse(providerBody);
                providerMessage = providerError.message || providerError.name || providerMessage;
            } catch {
                if (providerBody) {
                    providerMessage = providerBody.slice(0, 500);
                }
            }

            console.error('[api/contact] Resend rejected the email request.', {
                status: emailResponse.status,
                message: providerMessage
            });

            let publicError = 'The email provider rejected this message. Please try again later.';
            if (emailResponse.status === 401) {
                publicError = 'The email service credentials need attention. Please contact the site owner.';
            } else if (emailResponse.status === 403) {
                publicError = 'The configured sender is not authorized by the email service. Please contact the site owner.';
            } else if (emailResponse.status === 429) {
                publicError = 'The email service is temporarily busy. Please try again in a few minutes.';
            }

            return sendJson(response, { error: publicError }, 502);
        }

        return sendJson(response, { ok: true });
    } catch (error) {
        console.error('[api/contact] Resend request failed.', {
            message: error instanceof Error ? error.message : String(error)
        });
        return sendJson(response, { error: 'The message service could not be reached. Please try again.' }, 502);
    }
}
