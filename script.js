// VMP iOS 2 Test Cases - Interactive Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize
    initializeCollapsibles();
    initializeSearch();
    initializeFilters();
    updateStats();
});

// Collapsible Categories
function initializeCollapsibles() {
    const categoryHeaders = document.querySelectorAll('.category-header');
    
    categoryHeaders.forEach(header => {
        header.addEventListener('click', function() {
            this.classList.toggle('collapsed');
            const content = this.nextElementSibling;
            content.classList.toggle('hidden');
        });
    });
}

// Search Functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        filterTestCases(searchTerm);
    });
}

function filterTestCases(searchTerm) {
    const testCases = document.querySelectorAll('.test-case');
    let visibleCount = 0;
    
    testCases.forEach(testCase => {
        const text = testCase.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            testCase.style.display = 'block';
            visibleCount++;
        } else {
            testCase.style.display = 'none';
        }
    });
    
    // Show/hide empty categories
    updateCategoryVisibility();
    
    // Update stats
    updateFilteredStats(visibleCount);
}

// Filter by Priority
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Toggle active state
            if (this.classList.contains('active')) {
                this.classList.remove('active');
                showAllTestCases();
            } else {
                // Remove active from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter by priority
                const priority = this.dataset.priority;
                filterByPriority(priority);
            }
        });
    });
}

function filterByPriority(priority) {
    const testCases = document.querySelectorAll('.test-case');
    let visibleCount = 0;
    
    testCases.forEach(testCase => {
        if (testCase.classList.contains(`priority-${priority}`)) {
            testCase.style.display = 'block';
            visibleCount++;
        } else {
            testCase.style.display = 'none';
        }
    });
    
    updateCategoryVisibility();
    updateFilteredStats(visibleCount);
}

function showAllTestCases() {
    const testCases = document.querySelectorAll('.test-case');
    testCases.forEach(testCase => {
        testCase.style.display = 'block';
    });
    
    updateCategoryVisibility();
    updateStats();
}

// Update Category Visibility
function updateCategoryVisibility() {
    const categories = document.querySelectorAll('.test-category');
    
    categories.forEach(category => {
        const visibleTests = category.querySelectorAll('.test-case[style="display: block;"], .test-case:not([style])');
        const categoryHeader = category.querySelector('.category-header');
        
        if (visibleTests.length === 0) {
            category.style.display = 'none';
        } else {
            category.style.display = 'block';
            // Update count in header if exists
            const countSpan = categoryHeader.querySelector('.test-count');
            if (countSpan) {
                countSpan.textContent = `(${visibleTests.length})`;
            }
        }
    });
}

// Update Statistics
function updateStats() {
    const allTests = document.querySelectorAll('.test-case');
    const p0Tests = document.querySelectorAll('.test-case.priority-p0');
    const p1Tests = document.querySelectorAll('.test-case.priority-p1');
    const categories = document.querySelectorAll('.test-category');
    
    // Update stat cards if they exist
    updateStatCard('total-tests', allTests.length);
    updateStatCard('critical-tests', p0Tests.length);
    updateStatCard('high-priority', p1Tests.length);
    updateStatCard('categories', categories.length);
}

function updateFilteredStats(visibleCount) {
    const totalStat = document.querySelector('.stat-card:first-child .stat-number');
    if (totalStat) {
        const originalCount = totalStat.dataset.original || totalStat.textContent;
        totalStat.dataset.original = originalCount;
        totalStat.textContent = visibleCount;
        totalStat.style.color = visibleCount < originalCount ? 'var(--warning-color)' : 'var(--primary-color)';
    }
}

function updateStatCard(id, value) {
    const card = document.getElementById(id);
    if (card) {
        card.textContent = value;
    }
}

// Smooth Scroll
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Export Functionality
function exportToPDF() {
    window.print();
}

function exportToCSV() {
    const testCases = document.querySelectorAll('.test-case');
    let csv = 'ID,Title,Priority,Objective,Prerequisites,Analytics Event\n';
    
    testCases.forEach(testCase => {
        const id = testCase.querySelector('.test-id')?.textContent || '';
        const title = testCase.querySelector('.test-title')?.textContent || '';
        const priority = testCase.querySelector('.test-priority')?.textContent || '';
        const objective = testCase.querySelector('.test-objective')?.textContent || '';
        const prerequisites = testCase.querySelector('.test-section:nth-of-type(1) ul')?.textContent.replace(/\n/g, ' ').trim() || '';
        const analytics = testCase.querySelector('.tag.analytics')?.textContent || '';
        
        csv += `"${id}","${title}","${priority}","${objective}","${prerequisites}","${analytics}"\n`;
    });
    
    downloadCSV(csv, 'vmp_test_cases.csv');
}

function downloadCSV(csv, filename) {
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', filename);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// Toggle Dark Mode (optional)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Expand/Collapse All
function expandAll() {
    const categories = document.querySelectorAll('.category-header');
    categories.forEach(header => {
        header.classList.remove('collapsed');
        header.nextElementSibling.classList.remove('hidden');
    });
}

function collapseAll() {
    const categories = document.querySelectorAll('.category-header');
    categories.forEach(header => {
        header.classList.add('collapsed');
        header.nextElementSibling.classList.add('hidden');
    });
}

// Keyboard Shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + F for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.focus();
        }
    }
    
    // Ctrl/Cmd + E to expand all
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        expandAll();
    }
    
    // Ctrl/Cmd + Q to collapse all
    if ((e.ctrlKey || e.metaKey) && e.key === 'q') {
        e.preventDefault();
        collapseAll();
    }
});
