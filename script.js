// API Base URL
const API_BASE_URL = 'https://jobicy.com/api/v2/remote-jobs';

// DOM Elements
const searchBtn = document.getElementById('search-btn');
const searchTag = document.getElementById('search-tag');
const geoFilter = document.getElementById('geo-filter');
const industryFilter = document.getElementById('industry-filter');
const countFilter = document.getElementById('count-filter');
const jobsContainer = document.getElementById('jobs-container');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const resultsCount = document.getElementById('results-count');
const jobsSection = document.getElementById('jobs-section');

// Initialize - Load jobs on page load
document.addEventListener('DOMContentLoaded', () => {
    // Load jobs with default settings (no filters)
    loadJobs();
    
    // Add event listeners
    searchBtn.addEventListener('click', loadJobs);
    
    // Allow Enter key to trigger search
    searchTag.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            loadJobs();
        }
    });
    
    // Test API connection on load
    testApiConnection();
});

// Test API connection to verify it's working
async function testApiConnection() {
    try {
        const testUrl = `${API_BASE_URL}?count=5`;
        console.log('Testing API connection with:', testUrl);
        const response = await fetch(testUrl);
        const data = await response.json();
        console.log('API Test Response:', data);
        console.log('Response type:', Array.isArray(data) ? 'Array' : typeof data);
        if (typeof data === 'object' && !Array.isArray(data)) {
            console.log('Response keys:', Object.keys(data));
        }
    } catch (err) {
        console.error('API Connection Test Failed:', err);
    }
}

// Build API URL with query parameters
function buildApiUrl() {
    const params = new URLSearchParams();
    
    const count = countFilter.value || 20;
    params.append('count', count);
    
    if (geoFilter.value) {
        params.append('geo', geoFilter.value);
    }
    
    if (industryFilter.value) {
        params.append('industry', industryFilter.value);
    }
    
    if (searchTag.value.trim()) {
        params.append('tag', searchTag.value.trim());
    }
    
    const url = `${API_BASE_URL}?${params.toString()}`;
    return url;
}

// Fetch jobs from API
async function loadJobs() {
    // Show loading state
    showLoading();
    hideError();
    hideJobs();
    
    try {
        const url = buildApiUrl();
        console.log('Fetching from URL:', url);
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('API Response:', data);
        
        // Handle different response formats
        // The API might return an array directly or an object with a jobs property
        let jobs = null;
        if (Array.isArray(data)) {
            jobs = data;
        } else if (data && Array.isArray(data.jobs)) {
            jobs = data.jobs;
        } else if (data && data.data && Array.isArray(data.data)) {
            jobs = data.data;
        } else if (data && typeof data === 'object') {
            // Try to find any array property
            const arrayKeys = Object.keys(data).filter(key => Array.isArray(data[key]));
            if (arrayKeys.length > 0) {
                jobs = data[arrayKeys[0]];
            }
        }
        
        // Hide loading
        hideLoading();
        
        // Display jobs
        if (jobs && Array.isArray(jobs) && jobs.length > 0) {
            displayJobs(jobs);
        } else {
            console.warn('No jobs found in response:', data);
            showError('No jobs found. Try adjusting your filters or check the console for details.');
        }
    } catch (err) {
        hideLoading();
        const errorMsg = err.message.includes('Failed to fetch') || err.message.includes('CORS')
            ? 'Failed to load jobs. This might be a CORS issue. Please use a local server (run start-server.bat) instead of opening the file directly.'
            : `Failed to load jobs: ${err.message}. Please try again later.`;
        showError(errorMsg);
        console.error('Error fetching jobs:', err);
        console.error('Full error details:', {
            message: err.message,
            stack: err.stack,
            name: err.name
        });
    }
}

// Display jobs in the container
function displayJobs(jobs) {
    jobsContainer.innerHTML = '';
    
    resultsCount.textContent = `${jobs.length} Job${jobs.length !== 1 ? 's' : ''} Found`;
    
    jobs.forEach(job => {
        const jobCard = createJobCard(job);
        jobsContainer.appendChild(jobCard);
    });
    
    jobsSection.classList.remove('hidden');
}

// Create a job card element
function createJobCard(job) {
    const card = document.createElement('div');
    card.className = 'job-card';
    
    // Format publication date
    const pubDate = formatDate(job.pubDate);
    
    // Format salary
    const salaryInfo = formatSalary(job);
    
    // Create job badges
    const badges = createJobBadges(job);
    
    // Truncate description for preview
    const shortDescription = truncateText(stripHtml(job.jobDescription || job.jobExcerpt || ''), 150);
    const fullDescription = stripHtml(job.jobDescription || '');
    
    card.innerHTML = `
        <div class="job-header">
            ${job.companyLogo ? `<img src="${job.companyLogo}" alt="${job.companyName}" class="company-logo" onerror="this.style.display='none'">` : ''}
            <div class="job-title-section">
                <h3 class="job-title">${escapeHtml(job.jobTitle || 'Untitled Position')}</h3>
                <p class="company-name">${escapeHtml(job.companyName || 'Company Name Not Available')}</p>
            </div>
        </div>
        
        <div class="job-meta">
            ${badges}
        </div>
        
        ${job.jobExcerpt ? `<p class="job-excerpt">${escapeHtml(job.jobExcerpt)}</p>` : ''}
        
        ${fullDescription ? `
            <div class="job-description" id="desc-${job.id}" data-full="${escapeHtmlAttribute(fullDescription)}">
                ${escapeHtml(shortDescription)}
            </div>
            ${fullDescription.length > 150 ? `<button class="toggle-description" onclick="toggleDescription(${job.id})">Read more</button>` : ''}
        ` : ''}
        
        <div class="job-footer">
            <div>
                ${salaryInfo ? `<div class="salary-info">${salaryInfo}</div>` : ''}
                <div class="pub-date">Posted: ${pubDate}</div>
            </div>
            <a href="${job.url || '#'}" target="_blank" rel="noopener noreferrer" class="view-job-btn">
                View Job →
            </a>
        </div>
    `;
    
    return card;
}

// Create job badges
function createJobBadges(job) {
    const badges = [];
    
    if (job.jobType) {
        badges.push(`<span class="job-badge type">${escapeHtml(job.jobType)}</span>`);
    }
    
    if (job.jobLevel && job.jobLevel !== 'Any') {
        badges.push(`<span class="job-badge level">${escapeHtml(job.jobLevel)}</span>`);
    }
    
    if (job.jobGeo && job.jobGeo !== 'Anywhere') {
        badges.push(`<span class="job-badge">📍 ${escapeHtml(job.jobGeo)}</span>`);
    }
    
    if (job.jobIndustry) {
        badges.push(`<span class="job-badge">${escapeHtml(job.jobIndustry)}</span>`);
    }
    
    return badges.join('');
}

// Format salary information
function formatSalary(job) {
    if (!job.salaryMin && !job.salaryMax) {
        return null;
    }
    
    const currency = job.salaryCurrency || '';
    const period = job.salaryPeriod ? `/${job.salaryPeriod}` : '';
    
    if (job.salaryMin && job.salaryMax) {
        return `${currency}${job.salaryMin} - ${currency}${job.salaryMax}${period}`;
    } else if (job.salaryMin) {
        return `${currency}${job.salaryMin}+${period}`;
    } else if (job.salaryMax) {
        return `Up to ${currency}${job.salaryMax}${period}`;
    }
    
    return null;
}

// Format date
function formatDate(dateString) {
    if (!dateString) return 'Date not available';
    
    try {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
            return 'Today';
        } else if (diffDays === 2) {
            return 'Yesterday';
        } else if (diffDays <= 7) {
            return `${diffDays - 1} days ago`;
        } else {
            return date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            });
        }
    } catch (e) {
        return dateString;
    }
}

// Toggle job description expand/collapse
function toggleDescription(jobId) {
    const descElement = document.getElementById(`desc-${jobId}`);
    if (!descElement) return;
    
    const button = descElement.nextElementSibling;
    if (!button) return;
    
    if (descElement.classList.contains('expanded')) {
        // Collapse
        const fullText = descElement.getAttribute('data-full');
        const shortText = truncateText(fullText, 150);
        descElement.textContent = shortText;
        descElement.classList.remove('expanded');
        if (button) button.textContent = 'Read more';
    } else {
        // Expand
        const fullText = descElement.getAttribute('data-full');
        descElement.textContent = fullText;
        descElement.classList.add('expanded');
        if (button) button.textContent = 'Read less';
    }
}

// Utility functions
function stripHtml(html) {
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function escapeHtmlAttribute(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
}

// Show/hide UI elements
function showLoading() {
    loading.classList.remove('hidden');
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showError(message) {
    error.textContent = message;
    error.classList.remove('hidden');
}

function hideError() {
    error.classList.add('hidden');
}

function hideJobs() {
    jobsSection.classList.add('hidden');
}

// Make toggleDescription available globally
window.toggleDescription = toggleDescription;

