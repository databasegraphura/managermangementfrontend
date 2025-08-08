// Function to toggle sidebar on mobile devices
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    
    if (sidebar && sidebarToggle) {
        sidebar.classList.toggle('active');
        sidebarToggle.classList.toggle('active');
    }
}

// Initialize sidebar toggle functionality
function initSidebarToggle() {
    const sidebarToggle = document.getElementById('sidebar-toggle');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }
}

// Function to handle active state for header action buttons
function handleHeaderButtonClick(buttonId) {
    // Remove active class from all buttons
    const headerButtons = document.querySelectorAll('.header-actions button');
    headerButtons.forEach(button => {
        button.classList.remove('active');
    });
    
    // Add active class to clicked button
    const clickedButton = document.getElementById(buttonId);
    if (clickedButton) {
        clickedButton.classList.add('active');
        
        // Add ripple effect
        createRipple(clickedButton);
        
        // Update badge animation
        const badge = clickedButton.querySelector('.btn-badge');
        if (badge) {
            badge.classList.add('pulse');
            setTimeout(() => {
                badge.classList.remove('pulse');
            }, 1000);
        }
    }
}

// Function to create ripple effect on button click
function createRipple(button) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${0}px`;
    ripple.style.top = `${0}px`;
    
    // Remove existing ripples
    const existingRipple = button.querySelector('.ripple');
    if (existingRipple) {
        existingRipple.remove();
    }
    
    button.appendChild(ripple);
    
    // Remove ripple after animation completes
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Function to open modals
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
    }
}

// Function to close modals
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Function to handle tab switching
function switchTab(tabId, containerId) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll(`#${containerId} .tab-content`);
    tabContents.forEach(content => {
        content.style.display = 'none';
    });
    
    // Remove active class from all tabs
    const tabs = document.querySelectorAll(`#${containerId} .tab-btn`);
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab content and add active class to tab
    document.getElementById(tabId).style.display = 'block';
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
}

// Function to toggle profile dropdown on click
function toggleProfileDropdown() {
    const dropdownContent = document.querySelector('.profile-dropdown-content');
    if (dropdownContent) {
        dropdownContent.classList.toggle('show');
        
        // Close the dropdown when clicking outside
        document.addEventListener('click', function closeDropdown(event) {
            const profileDropdown = document.querySelector('.profile-dropdown');
            if (profileDropdown && !profileDropdown.contains(event.target)) {
                dropdownContent.classList.remove('show');
                document.removeEventListener('click', closeDropdown);
            }
        });
    }
}

// Initialize page functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize sidebar toggle for responsive design
    initSidebarToggle();
    
    // Set initial active states based on current page
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'proposals.html') {
        const proposalsButton = document.getElementById('proposals-btn');
        if (proposalsButton) proposalsButton.classList.add('active');
        initProposalsPage();
    } else if (currentPage === 'custom-plan.html') {
        const customPlanButton = document.getElementById('custom-plan-btn');
        if (customPlanButton) customPlanButton.classList.add('active');
        initCustomPlanPage();
    } else if (currentPage === 'work-order.html') {
        const workOrderButton = document.getElementById('work-order-btn');
        if (workOrderButton) workOrderButton.classList.add('active');
        initWorkOrderPage();
    }
    
    // Add event listeners for close modal buttons
    const closeButtons = document.querySelectorAll('.close-modal-btn');
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modalId = this.closest('.proposal-modal, .work-order-modal, .modal-content').id;
            closeModal(modalId);
        });
    });
    
    // Add event listeners for cancel buttons in modals
    const cancelButtons = document.querySelectorAll('.cancel-btn');
    cancelButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modalId = this.closest('.proposal-modal, .work-order-modal, .modal-content').id;
            closeModal(modalId);
        });
    });
    
    // Initialize tabs if they exist
    const tabButtons = document.querySelectorAll('.tab-btn');
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                const containerId = this.closest('.tabs-container') ? this.closest('.tabs-container').id : 'work-order-tabs-container';
                switchTab(tabId, containerId);
            });
        });
        
        // Activate first tab by default
        const firstTabBtn = tabButtons[0];
        if (firstTabBtn) {
            const firstTabId = firstTabBtn.getAttribute('data-tab');
            const containerId = firstTabBtn.closest('.tabs-container') ? firstTabBtn.closest('.tabs-container').id : 'work-order-tabs-container';
            switchTab(firstTabId, containerId);
        }
    }
    
    // Add event listeners for header action buttons
const proposalsBtn = document.getElementById('proposals-btn');
if (proposalsBtn) {
    proposalsBtn.addEventListener('click', function() {
        handleHeaderButtonClick('proposals-btn');
        setTimeout(function() { window.location.href='./proposals.html'; }, 200);
    });
}

const customPlanBtn = document.getElementById('custom-plan-btn');
if (customPlanBtn) {
    customPlanBtn.addEventListener('click', function() {
        handleHeaderButtonClick('custom-plan-btn');
        setTimeout(function() { window.location.href='./custom-plan.html'; }, 200);
    });
}

const workOrderBtn = document.getElementById('work-order-btn');
if (workOrderBtn) {
    workOrderBtn.addEventListener('click', function() {
        handleHeaderButtonClick('work-order-btn');
        setTimeout(function() { window.location.href='./work-order.html'; }, 200);
    });
}

// Add event listener for profile button
const profileBtn = document.querySelector('.profile-btn');
if (profileBtn) {
    profileBtn.addEventListener('click', function(event) {
        event.stopPropagation(); // Prevent the click from immediately closing the dropdown
        toggleProfileDropdown();
    });
}
});

// Initialize Proposals Page
function initProposalsPage() {
    // Create proposal button
    const createProposalBtn = document.querySelector('.create-proposal-btn');
    if (createProposalBtn) {
        createProposalBtn.addEventListener('click', function() {
            openModal('createProposalModal');
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('createProposalModal');
        if (event.target === modal) {
            closeModal('createProposalModal');
        }
    });
    
    // Form submission
    const proposalForm = document.getElementById('proposalForm');
    if (proposalForm) {
        proposalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Proposal created successfully!');
            closeModal('createProposalModal');
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            console.log('Status filter changed to: ' + this.value);
            // Filter implementation would go here
        });
    }
    
    const dateFilter = document.getElementById('date-filter');
    if (dateFilter) {
        dateFilter.addEventListener('change', function() {
            console.log('Date filter changed to: ' + this.value);
            // Filter implementation would go here
        });
    }
    
    const searchProposals = document.getElementById('search-proposals');
    if (searchProposals) {
        searchProposals.addEventListener('input', function() {
            console.log('Searching for: ' + this.value);
            // Search implementation would go here
        });
    }
    
    // Action buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Viewing proposal: ' + proposalId);
            // View implementation would go here
        });
    });
    
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Editing proposal: ' + proposalId);
            // Edit implementation would go here
        });
    });
    
    const duplicateButtons = document.querySelectorAll('.duplicate-btn');
    duplicateButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Duplicating proposal: ' + proposalId);
            // Duplicate implementation would go here
        });
    });
}

// Initialize Custom Plan Page
function initCustomPlanPage() {
    // Template selection
    const templateItems = document.querySelectorAll('.template-item');
    if (templateItems.length > 0) {
        templateItems.forEach(item => {
            item.addEventListener('click', function() {
                document.querySelectorAll('.template-item').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
                // In a real application, this would load the selected template
                alert('Template selected: ' + this.querySelector('h4').textContent);
            });
        });
    }
    
    // Component items
    const componentItems = document.querySelectorAll('.component-item');
    if (componentItems.length > 0) {
        componentItems.forEach(item => {
            item.addEventListener('click', function() {
                alert('Component added: ' + this.textContent);
                // In a real application, this would add the component to the plan
            });
        });
    }
    
    // Add component button
    const addComponentBtn = document.querySelector('.add-component-btn');
    if (addComponentBtn) {
        addComponentBtn.addEventListener('click', function() {
            alert('Add new component clicked');
            // In a real application, this would open a component selection modal
        });
    }
    
    // Add timeline item button
    const addTimelineBtn = document.querySelector('.add-timeline-btn');
    if (addTimelineBtn) {
        addTimelineBtn.addEventListener('click', function() {
            alert('Add new timeline item clicked');
            // In a real application, this would open a timeline item form
        });
    }
    
    // Plan action buttons
    const previewBtn = document.querySelector('.preview-btn');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            alert('Preview plan clicked');
            // In a real application, this would show a preview of the plan
        });
    }
    
    const exportBtn = document.querySelector('.export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            alert('Export plan clicked');
            // In a real application, this would export the plan as PDF or other format
        });
    }
    
    // Edit component buttons
    const editComponentBtns = document.querySelectorAll('.edit-component');
    if (editComponentBtns.length > 0) {
        editComponentBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const componentName = this.closest('.component-header').querySelector('h4').textContent;
                alert('Edit component: ' + componentName);
                // In a real application, this would open an edit form for the component
            });
        });
    }
    
    const removeComponentBtns = document.querySelectorAll('.remove-component');
    if (removeComponentBtns.length > 0) {
        removeComponentBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const componentName = this.closest('.component-header').querySelector('h4').textContent;
                if (confirm('Are you sure you want to remove: ' + componentName + '?')) {
                    // In a real application, this would remove the component
                    alert('Component removed');
                }
            });
        });
    }
}

// Initialize Work Order Page
function initWorkOrderPage() {
    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                // In a real application, this would filter the work orders based on the selected tab
                console.log('Tab selected:', tabId);
            });
        });
    }
    
    // Create work order button
    const createOrderBtn = document.querySelector('.create-order-btn');
    if (createOrderBtn) {
        createOrderBtn.addEventListener('click', function() {
            openModal('createOrderModal');
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('createOrderModal');
        if (event.target === modal) {
            closeModal('createOrderModal');
        }
    });
    
    // Form submission
    const workOrderForm = document.getElementById('workOrderForm');
    if (workOrderForm) {
        workOrderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Work order created successfully!');
            closeModal('createOrderModal');
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            console.log('Status filter changed to:', this.value);
            // Filter implementation would go here
        });
    }
    
    const priorityFilter = document.getElementById('priority-filter');
    if (priorityFilter) {
        priorityFilter.addEventListener('change', function() {
            console.log('Priority filter changed to:', this.value);
            // Filter implementation would go here
        });
    }
    
    const searchOrders = document.getElementById('search-orders');
    if (searchOrders) {
        searchOrders.addEventListener('input', function() {
            console.log('Searching for:', this.value);
            // Search implementation would go here
        });
    }
    
    // Date range filters
    const dateFrom = document.getElementById('date-from');
    if (dateFrom) {
        dateFrom.addEventListener('change', function() {
            console.log('Date from:', this.value);
            // Filter implementation would go here
        });
    }
    
    const dateTo = document.getElementById('date-to');
    if (dateTo) {
        dateTo.addEventListener('change', function() {
            console.log('Date to:', this.value);
            // Filter implementation would go here
        });
    }
    
    // Work order actions
    const viewBtns = document.querySelectorAll('.view-btn');
    if (viewBtns.length > 0) {
        viewBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('View details for ' + orderId);
                // In a real application, this would open the work order details page
            });
        });
    }
    
    const editBtns = document.querySelectorAll('.edit-btn');
    if (editBtns.length > 0) {
        editBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Edit ' + orderId);
                // In a real application, this would open the edit form
            });
        });
    }
    
    const statusBtns = document.querySelectorAll('.status-btn');
    if (statusBtns.length > 0) {
        statusBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Update status for ' + orderId);
                // In a real application, this would open a status update dialog
            });
        });
    }
    
    const duplicateBtns = document.querySelectorAll('.duplicate-btn');
    if (duplicateBtns.length > 0) {
        duplicateBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Duplicate ' + orderId);
                // In a real application, this would create a duplicate work order
            });
        });
    }
    
    const archiveBtns = document.querySelectorAll('.archive-btn');
    if (archiveBtns.length > 0) {
        archiveBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                if (confirm('Are you sure you want to archive ' + orderId + '?')) {
                    alert(orderId + ' archived');
                    // In a real application, this would archive the work order
                }
            });
        });
    }
}

// Add event listener for profile button
let profileBtn = document.querySelector('.profile-btn');
if (profileBtn) {
    profileBtn.addEventListener('click', function(event) {
        event.stopPropagation(); // Prevent the click from immediately closing the dropdown
        toggleProfileDropdown();
    });
}; // Close profileBtn event listener
 // Close DOMContentLoaded event listener

// Initialize Proposals Page
function initProposalsPage() {
    // Create proposal button
    const createProposalBtn = document.querySelector('.create-proposal-btn');
    if (createProposalBtn) {
        createProposalBtn.addEventListener('click', function() {
            openModal('createProposalModal');
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('createProposalModal');
        if (event.target === modal) {
            closeModal('createProposalModal');
        }
    });
    
    // Form submission
    const proposalForm = document.getElementById('proposalForm');
    if (proposalForm) {
        proposalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Proposal created successfully!');
            closeModal('createProposalModal');
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            console.log('Status filter changed to: ' + this.value);
            // Filter implementation would go here
        });
    }
    
    const dateFilter = document.getElementById('date-filter');
    if (dateFilter) {
        dateFilter.addEventListener('change', function() {
            console.log('Date filter changed to: ' + this.value);
            // Filter implementation would go here
        });
    }
    
    const searchProposals = document.getElementById('search-proposals');
    if (searchProposals) {
        searchProposals.addEventListener('input', function() {
            console.log('Searching for: ' + this.value);
            // Search implementation would go here
        });
    }
    
    // Action buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Viewing proposal: ' + proposalId);
            // View implementation would go here
        });
    });
    
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Editing proposal: ' + proposalId);
            // Edit implementation would go here
        });
    });
    
    const duplicateButtons = document.querySelectorAll('.duplicate-btn');
    duplicateButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Duplicating proposal: ' + proposalId);
            // Duplicate implementation would go here
        });
    });
}

// Initialize Custom Plan Page
function initCustomPlanPage() {
    // Template selection
    const templateItems = document.querySelectorAll('.template-item');
    if (templateItems.length > 0) {
        templateItems.forEach(item => {
            item.addEventListener('click', function() {
                document.querySelectorAll('.template-item').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
                // In a real application, this would load the selected template
                alert('Template selected: ' + this.querySelector('h4').textContent);
            });
        });
    }
    
    // Component items
    const componentItems = document.querySelectorAll('.component-item');
    if (componentItems.length > 0) {
        componentItems.forEach(item => {
            item.addEventListener('click', function() {
                alert('Component added: ' + this.textContent);
                // In a real application, this would add the component to the plan
            });
        });
    }
    
    // Add component button
    const addComponentBtn = document.querySelector('.add-component-btn');
    if (addComponentBtn) {
        addComponentBtn.addEventListener('click', function() {
            alert('Add new component clicked');
            // In a real application, this would open a component selection modal
        });
    }
    
    // Add timeline item button
    const addTimelineBtn = document.querySelector('.add-timeline-btn');
    if (addTimelineBtn) {
        addTimelineBtn.addEventListener('click', function() {
            alert('Add new timeline item clicked');
            // In a real application, this would open a timeline item form
        });
    }
    
    // Plan action buttons
    const previewBtn = document.querySelector('.preview-btn');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            alert('Preview plan clicked');
            // In a real application, this would show a preview of the plan
        });
    }
    
    const exportBtn = document.querySelector('.export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            alert('Export plan clicked');
            // In a real application, this would export the plan as PDF or other format
        });
    }
    
    // Edit component buttons
    const editComponentBtns = document.querySelectorAll('.edit-component');
    if (editComponentBtns.length > 0) {
        editComponentBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const componentName = this.closest('.component-header').querySelector('h4').textContent;
                alert('Edit component: ' + componentName);
                // In a real application, this would open an edit form for the component
            });
        });
    }
    
    const removeComponentBtns = document.querySelectorAll('.remove-component');
    if (removeComponentBtns.length > 0) {
        removeComponentBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const componentName = this.closest('.component-header').querySelector('h4').textContent;
                if (confirm('Are you sure you want to remove: ' + componentName + '?')) {
                    // In a real application, this would remove the component
                    alert('Component removed');
                }
            });
        });
    }
}

// Initialize Work Order Page
function initWorkOrderPage() {
    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                // In a real application, this would filter the work orders based on the selected tab
                console.log('Tab selected:', tabId);
            });
        });
    }
    
    // Create work order button
    const createOrderBtn = document.querySelector('.create-order-btn');
    if (createOrderBtn) {
        createOrderBtn.addEventListener('click', function() {
            openModal('createOrderModal');
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('createOrderModal');
        if (event.target === modal) {
            closeModal('createOrderModal');
        }
    });
    
    // Form submission
    const workOrderForm = document.getElementById('workOrderForm');
    if (workOrderForm) {
        workOrderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Work order created successfully!');
            closeModal('createOrderModal');
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            console.log('Status filter changed to:', this.value);
            // Filter implementation would go here
        });
    }
    
    const priorityFilter = document.getElementById('priority-filter');
    if (priorityFilter) {
        priorityFilter.addEventListener('change', function() {
            console.log('Priority filter changed to:', this.value);
            // Filter implementation would go here
        });
    }
    
    const searchOrders = document.getElementById('search-orders');
    if (searchOrders) {
        searchOrders.addEventListener('input', function() {
            console.log('Searching for:', this.value);
            // Search implementation would go here
        });
    }
    
    // Date range filters
    const dateFrom = document.getElementById('date-from');
    if (dateFrom) {
        dateFrom.addEventListener('change', function() {
            console.log('Date from:', this.value);
            // Filter implementation would go here
        });
    }
    
    const dateTo = document.getElementById('date-to');
    if (dateTo) {
        dateTo.addEventListener('change', function() {
            console.log('Date to:', this.value);
            // Filter implementation would go here
        });
    }
    
    // Work order actions
    const viewBtns = document.querySelectorAll('.view-btn');
    if (viewBtns.length > 0) {
        viewBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('View details for ' + orderId);
                // In a real application, this would open the work order details page
            });
        });
    }
    
    const editBtns = document.querySelectorAll('.edit-btn');
    if (editBtns.length > 0) {
        editBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Edit ' + orderId);
                // In a real application, this would open the edit form
            });
        });
    }
    
    const statusBtns = document.querySelectorAll('.status-btn');
    if (statusBtns.length > 0) {
        statusBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Update status for ' + orderId);
                // In a real application, this would open a status update dialog
            });
        });
    }
    
    const duplicateBtns = document.querySelectorAll('.duplicate-btn');
    if (duplicateBtns.length > 0) {
        duplicateBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Duplicate ' + orderId);
                // In a real application, this would create a duplicate work order
            });
        });
    }
    
    const archiveBtns = document.querySelectorAll('.archive-btn');
    if (archiveBtns.length > 0) {
        archiveBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                if (confirm('Are you sure you want to archive ' + orderId + '?')) {
                    alert(orderId + ' archived');
                    // In a real application, this would archive the work order
                }
            });
        });
    }
}

// Add event listener for profile button
const profileBtn = document.querySelector('.profile-btn');
if (profileBtn) {
    profileBtn.addEventListener('click', function(event) {
        event.stopPropagation(); // Prevent the click from immediately closing the dropdown
        toggleProfileDropdown();
    });
}; // Close profileBtn event listener
});

// Initialize Proposals Page
function initProposalsPage() {
    // Create proposal button
    const createProposalBtn = document.querySelector('.create-proposal-btn');
    if (createProposalBtn) {
        createProposalBtn.addEventListener('click', function() {
            openModal('createProposalModal');
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('createProposalModal');
        if (event.target === modal) {
            closeModal('createProposalModal');
        }
    });
    
    // Form submission
    const proposalForm = document.getElementById('proposalForm');
    if (proposalForm) {
        proposalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Proposal created successfully!');
            closeModal('createProposalModal');
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            console.log('Status filter changed to: ' + this.value);
            // Filter implementation would go here
        });
    }
    
    const dateFilter = document.getElementById('date-filter');
    if (dateFilter) {
        dateFilter.addEventListener('change', function() {
            console.log('Date filter changed to: ' + this.value);
            // Filter implementation would go here
        });
    }
    
    const searchProposals = document.getElementById('search-proposals');
    if (searchProposals) {
        searchProposals.addEventListener('input', function() {
            console.log('Searching for: ' + this.value);
            // Search implementation would go here
        });
    }
    
    // Action buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Viewing proposal: ' + proposalId);
            // View implementation would go here
        });
    });
    
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Editing proposal: ' + proposalId);
            // Edit implementation would go here
        });
    });
    
    const duplicateButtons = document.querySelectorAll('.duplicate-btn');
    duplicateButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Duplicating proposal: ' + proposalId);
            // Duplicate implementation would go here
        });
    });
}

// Initialize Custom Plan Page
function initCustomPlanPage() {
    // Template selection
    const templateItems = document.querySelectorAll('.template-item');
    if (templateItems.length > 0) {
        templateItems.forEach(item => {
            item.addEventListener('click', function() {
                document.querySelectorAll('.template-item').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
                // In a real application, this would load the selected template
                alert('Template selected: ' + this.querySelector('h4').textContent);
            });
        });
    }
    
    // Component items
    const componentItems = document.querySelectorAll('.component-item');
    if (componentItems.length > 0) {
        componentItems.forEach(item => {
            item.addEventListener('click', function() {
                alert('Component added: ' + this.textContent);
                // In a real application, this would add the component to the plan
            });
        });
    }
    
    // Add component button
    const addComponentBtn = document.querySelector('.add-component-btn');
    if (addComponentBtn) {
        addComponentBtn.addEventListener('click', function() {
            alert('Add new component clicked');
            // In a real application, this would open a component selection modal
        });
    }
    
    // Add timeline item button
    const addTimelineBtn = document.querySelector('.add-timeline-btn');
    if (addTimelineBtn) {
        addTimelineBtn.addEventListener('click', function() {
            alert('Add new timeline item clicked');
            // In a real application, this would open a timeline item form
        });
    }
    
    // Plan action buttons
    const previewBtn = document.querySelector('.preview-btn');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            alert('Preview plan clicked');
            // In a real application, this would show a preview of the plan
        });
    }
    
    const exportBtn = document.querySelector('.export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            alert('Export plan clicked');
            // In a real application, this would export the plan as PDF or other format
        });
    }
    
    // Edit component buttons
    const editComponentBtns = document.querySelectorAll('.edit-component');
    if (editComponentBtns.length > 0) {
        editComponentBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const componentName = this.closest('.component-header').querySelector('h4').textContent;
                alert('Edit component: ' + componentName);
                // In a real application, this would open an edit form for the component
            });
        });
    }
    
    const removeComponentBtns = document.querySelectorAll('.remove-component');
    if (removeComponentBtns.length > 0) {
        removeComponentBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const componentName = this.closest('.component-header').querySelector('h4').textContent;
                if (confirm('Are you sure you want to remove: ' + componentName + '?')) {
                    // In a real application, this would remove the component
                    alert('Component removed');
                }
            });
        });
    }
}

// Initialize Work Order Page
function initWorkOrderPage() {
    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                // In a real application, this would filter the work orders based on the selected tab
                console.log('Tab selected:', tabId);
            });
        });
    }
    
    // Create work order button
    const createOrderBtn = document.querySelector('.create-order-btn');
    if (createOrderBtn) {
        createOrderBtn.addEventListener('click', function() {
            openModal('createOrderModal');
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('createOrderModal');
        if (event.target === modal) {
            closeModal('createOrderModal');
        }
    });
    
    // Form submission
    const workOrderForm = document.getElementById('workOrderForm');
    if (workOrderForm) {
        workOrderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Work order created successfully!');
            closeModal('createOrderModal');
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            console.log('Status filter changed to:', this.value);
            // Filter implementation would go here
        });
    }
    
    const priorityFilter = document.getElementById('priority-filter');
    if (priorityFilter) {
        priorityFilter.addEventListener('change', function() {
            console.log('Priority filter changed to:', this.value);
            // Filter implementation would go here
        });
    }
    
    const searchOrders = document.getElementById('search-orders');
    if (searchOrders) {
        searchOrders.addEventListener('input', function() {
            console.log('Searching for:', this.value);
            // Search implementation would go here
        });
    }
    
    // Date range filters
    const dateFrom = document.getElementById('date-from');
    if (dateFrom) {
        dateFrom.addEventListener('change', function() {
            console.log('Date from:', this.value);
            // Filter implementation would go here
        });
    }
    
    const dateTo = document.getElementById('date-to');
    if (dateTo) {
        dateTo.addEventListener('change', function() {
            console.log('Date to:', this.value);
            // Filter implementation would go here
        });
    }
    
    // Work order actions
    const viewBtns = document.querySelectorAll('.view-btn');
    if (viewBtns.length > 0) {
        viewBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('View details for ' + orderId);
                // In a real application, this would open the work order details page
            });
        });
    }
    
    const editBtns = document.querySelectorAll('.edit-btn');
    if (editBtns.length > 0) {
        editBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Edit ' + orderId);
                // In a real application, this would open the edit form
            });
        });
    }
    
    const statusBtns = document.querySelectorAll('.status-btn');
    if (statusBtns.length > 0) {
        statusBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Update status for ' + orderId);
                // In a real application, this would open a status update dialog
            });
        });
    }
    
    const duplicateBtns = document.querySelectorAll('.duplicate-btn');
    if (duplicateBtns.length > 0) {
        duplicateBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Duplicate ' + orderId);
                // In a real application, this would create a duplicate work order
            });
        });
    }
    
    const archiveBtns = document.querySelectorAll('.archive-btn');
    if (archiveBtns.length > 0) {
        archiveBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                if (confirm('Are you sure you want to archive ' + orderId + '?')) {
                    alert(orderId + ' archived');
                    // In a real application, this would archive the work order
                }
            });
        });
    }
}

// Add event listener for profile button
const profileBtn = document.querySelector('.profile-btn');
if (profileBtn) {
    profileBtn.addEventListener('click', function(event) {
        event.stopPropagation(); // Prevent the click from immediately closing the dropdown
        toggleProfileDropdown();
    });
}; // Close profileBtn event listener
});

// Initialize Proposals Page
function initProposalsPage() {
    // Create proposal button
    const createProposalBtn = document.querySelector('.create-proposal-btn');
    if (createProposalBtn) {
        createProposalBtn.addEventListener('click', function() {
            openModal('createProposalModal');
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('createProposalModal');
        if (event.target === modal) {
            closeModal('createProposalModal');
        }
    });
    
    // Form submission
    const proposalForm = document.getElementById('proposalForm');
    if (proposalForm) {
        proposalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Proposal created successfully!');
            closeModal('createProposalModal');
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            console.log('Status filter changed to: ' + this.value);
            // Filter implementation would go here
        });
    }
    
    const dateFilter = document.getElementById('date-filter');
    if (dateFilter) {
        dateFilter.addEventListener('change', function() {
            console.log('Date filter changed to: ' + this.value);
            // Filter implementation would go here
        });
    }
    
    const searchProposals = document.getElementById('search-proposals');
    if (searchProposals) {
        searchProposals.addEventListener('input', function() {
            console.log('Searching for: ' + this.value);
            // Search implementation would go here
        });
    }
    
    // Action buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Viewing proposal: ' + proposalId);
            // View implementation would go here
        });
    });
    
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Editing proposal: ' + proposalId);
            // Edit implementation would go here
        });
    });
    
    const duplicateButtons = document.querySelectorAll('.duplicate-btn');
    duplicateButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Duplicating proposal: ' + proposalId);
            // Duplicate implementation would go here
        });
    });
}

// Initialize Custom Plan Page
function initCustomPlanPage() {
    // Template selection
    const templateItems = document.querySelectorAll('.template-item');
    if (templateItems.length > 0) {
        templateItems.forEach(item => {
            item.addEventListener('click', function() {
                document.querySelectorAll('.template-item').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
                // In a real application, this would load the selected template
                alert('Template selected: ' + this.querySelector('h4').textContent);
            });
        });
    }
    
    // Component items
    const componentItems = document.querySelectorAll('.component-item');
    if (componentItems.length > 0) {
        componentItems.forEach(item => {
            item.addEventListener('click', function() {
                alert('Component added: ' + this.textContent);
                // In a real application, this would add the component to the plan
            });
        });
    }
    
    // Add component button
    const addComponentBtn = document.querySelector('.add-component-btn');
    if (addComponentBtn) {
        addComponentBtn.addEventListener('click', function() {
            alert('Add new component clicked');
            // In a real application, this would open a component selection modal
        });
    }
    
    // Add timeline item button
    const addTimelineBtn = document.querySelector('.add-timeline-btn');
    if (addTimelineBtn) {
        addTimelineBtn.addEventListener('click', function() {
            alert('Add new timeline item clicked');
            // In a real application, this would open a timeline item form
        });
    }
    
    // Plan action buttons
    const previewBtn = document.querySelector('.preview-btn');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            alert('Preview plan clicked');
            // In a real application, this would show a preview of the plan
        });
    }
    
    const exportBtn = document.querySelector('.export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            alert('Export plan clicked');
            // In a real application, this would export the plan as PDF or other format
        });
    }
    
    // Edit component buttons
    const editComponentBtns = document.querySelectorAll('.edit-component');
    if (editComponentBtns.length > 0) {
        editComponentBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const componentName = this.closest('.component-header').querySelector('h4').textContent;
                alert('Edit component: ' + componentName);
                // In a real application, this would open an edit form for the component
            });
        });
    }
    
    const removeComponentBtns = document.querySelectorAll('.remove-component');
    if (removeComponentBtns.length > 0) {
        removeComponentBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const componentName = this.closest('.component-header').querySelector('h4').textContent;
                if (confirm('Are you sure you want to remove: ' + componentName + '?')) {
                    // In a real application, this would remove the component
                    alert('Component removed');
                }
            });
        });
    }
}

// Initialize Work Order Page
function initWorkOrderPage() {
    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                // In a real application, this would filter the work orders based on the selected tab
                console.log('Tab selected:', tabId);
            });
        });
    }
    
    // Create work order button
    const createOrderBtn = document.querySelector('.create-order-btn');
    if (createOrderBtn) {
        createOrderBtn.addEventListener('click', function() {
            openModal('createOrderModal');
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('createOrderModal');
        if (event.target === modal) {
            closeModal('createOrderModal');
        }
    });
    
    // Form submission
    const workOrderForm = document.getElementById('workOrderForm');
    if (workOrderForm) {
        workOrderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Work order created successfully!');
            closeModal('createOrderModal');
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            console.log('Status filter changed to:', this.value);
            // Filter implementation would go here
        });
    }
    
    const priorityFilter = document.getElementById('priority-filter');
    if (priorityFilter) {
        priorityFilter.addEventListener('change', function() {
            console.log('Priority filter changed to:', this.value);
            // Filter implementation would go here
        });
    }
    
    const searchOrders = document.getElementById('search-orders');
    if (searchOrders) {
        searchOrders.addEventListener('input', function() {
            console.log('Searching for:', this.value);
            // Search implementation would go here
        });
    }
    
    // Date range filters
    const dateFrom = document.getElementById('date-from');
    if (dateFrom) {
        dateFrom.addEventListener('change', function() {
            console.log('Date from:', this.value);
            // Filter implementation would go here
        });
    }
    
    const dateTo = document.getElementById('date-to');
    if (dateTo) {
        dateTo.addEventListener('change', function() {
            console.log('Date to:', this.value);
            // Filter implementation would go here
        });
    }
    
    // Work order actions
    const viewBtns = document.querySelectorAll('.view-btn');
    if (viewBtns.length > 0) {
        viewBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('View details for ' + orderId);
                // In a real application, this would open the work order details page
            });
        });
    }
    
    const editBtns = document.querySelectorAll('.edit-btn');
    if (editBtns.length > 0) {
        editBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Edit ' + orderId);
                // In a real application, this would open the edit form
            });
        });
    }
    
    const statusBtns = document.querySelectorAll('.status-btn');
    if (statusBtns.length > 0) {
        statusBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Update status for ' + orderId);
                // In a real application, this would open a status update dialog
            });
        });
    }
    
    const duplicateBtns = document.querySelectorAll('.duplicate-btn');
    if (duplicateBtns.length > 0) {
        duplicateBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Duplicate ' + orderId);
                // In a real application, this would create a duplicate work order
            });
        });
    }
    
    const archiveBtns = document.querySelectorAll('.archive-btn');
    if (archiveBtns.length > 0) {
        archiveBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                if (confirm('Are you sure you want to archive ' + orderId + '?')) {
                    alert(orderId + ' archived');
                    // In a real application, this would archive the work order
                }
            });
        });
    }
}

// Add event listener for profile button
const profileBtn = document.querySelector('.profile-btn');
if (profileBtn) {
    profileBtn.addEventListener('click', function(event) {
        event.stopPropagation(); // Prevent the click from immediately closing the dropdown
        toggleProfileDropdown();
    });
}; // Close profileBtn event listener
});

// Initialize Proposals Page
function initProposalsPage() {
    // Create proposal button
    const createProposalBtn = document.querySelector('.create-proposal-btn');
    if (createProposalBtn) {
        createProposalBtn.addEventListener('click', function() {
            openModal('createProposalModal');
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('createProposalModal');
        if (event.target === modal) {
            closeModal('createProposalModal');
        }
    });
    
    // Form submission
    const proposalForm = document.getElementById('proposalForm');
    if (proposalForm) {
        proposalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Proposal created successfully!');
            closeModal('createProposalModal');
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            console.log('Status filter changed to: ' + this.value);
            // Filter implementation would go here
        });
    }
    
    const dateFilter = document.getElementById('date-filter');
    if (dateFilter) {
        dateFilter.addEventListener('change', function() {
            console.log('Date filter changed to: ' + this.value);
            // Filter implementation would go here
        });
    }
    
    const searchProposals = document.getElementById('search-proposals');
    if (searchProposals) {
        searchProposals.addEventListener('input', function() {
            console.log('Searching for: ' + this.value);
            // Search implementation would go here
        });
    }
    
    // Action buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Viewing proposal: ' + proposalId);
            // View implementation would go here
        });
    });
    
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Editing proposal: ' + proposalId);
            // Edit implementation would go here
        });
    });
    
    const duplicateButtons = document.querySelectorAll('.duplicate-btn');
    duplicateButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Duplicating proposal: ' + proposalId);
            // Duplicate implementation would go here
        });
    });
}

// Initialize Custom Plan Page
function initCustomPlanPage() {
    // Template selection
    const templateItems = document.querySelectorAll('.template-item');
    if (templateItems.length > 0) {
        templateItems.forEach(item => {
            item.addEventListener('click', function() {
                document.querySelectorAll('.template-item').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
                // In a real application, this would load the selected template
                alert('Template selected: ' + this.querySelector('h4').textContent);
            });
        });
    }
    
    // Component items
    const componentItems = document.querySelectorAll('.component-item');
    if (componentItems.length > 0) {
        componentItems.forEach(item => {
            item.addEventListener('click', function() {
                alert('Component added: ' + this.textContent);
                // In a real application, this would add the component to the plan
            });
        });
    }
    
    // Add component button
    const addComponentBtn = document.querySelector('.add-component-btn');
    if (addComponentBtn) {
        addComponentBtn.addEventListener('click', function() {
            alert('Add new component clicked');
            // In a real application, this would open a component selection modal
        });
    }
    
    // Add timeline item button
    const addTimelineBtn = document.querySelector('.add-timeline-btn');
    if (addTimelineBtn) {
        addTimelineBtn.addEventListener('click', function() {
            alert('Add new timeline item clicked');
            // In a real application, this would open a timeline item form
        });
    }
    
    // Plan action buttons
    const previewBtn = document.querySelector('.preview-btn');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            alert('Preview plan clicked');
            // In a real application, this would show a preview of the plan
        });
    }
    
    const exportBtn = document.querySelector('.export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            alert('Export plan clicked');
            // In a real application, this would export the plan as PDF or other format
        });
    }
    
    // Edit component buttons
    const editComponentBtns = document.querySelectorAll('.edit-component');
    if (editComponentBtns.length > 0) {
        editComponentBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const componentName = this.closest('.component-header').querySelector('h4').textContent;
                alert('Edit component: ' + componentName);
                // In a real application, this would open an edit form for the component
            });
        });
    }
    
    const removeComponentBtns = document.querySelectorAll('.remove-component');
    if (removeComponentBtns.length > 0) {
        removeComponentBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const componentName = this.closest('.component-header').querySelector('h4').textContent;
                if (confirm('Are you sure you want to remove: ' + componentName + '?')) {
                    // In a real application, this would remove the component
                    alert('Component removed');
                }
            });
        });
    }
}

// Initialize Work Order Page
function initWorkOrderPage() {
    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                // In a real application, this would filter the work orders based on the selected tab
                console.log('Tab selected:', tabId);
            });
        });
    }
    
    // Create work order button
    const createOrderBtn = document.querySelector('.create-order-btn');
    if (createOrderBtn) {
        createOrderBtn.addEventListener('click', function() {
            openModal('createOrderModal');
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('createOrderModal');
        if (event.target === modal) {
            closeModal('createOrderModal');
        }
    });
    
    // Form submission
    const workOrderForm = document.getElementById('workOrderForm');
    if (workOrderForm) {
        workOrderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Work order created successfully!');
            closeModal('createOrderModal');
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            console.log('Status filter changed to:', this.value);
            // Filter implementation would go here
        });
    }
    
    const priorityFilter = document.getElementById('priority-filter');
    if (priorityFilter) {
        priorityFilter.addEventListener('change', function() {
            console.log('Priority filter changed to:', this.value);
            // Filter implementation would go here
        });
    }
    
    const searchOrders = document.getElementById('search-orders');
    if (searchOrders) {
        searchOrders.addEventListener('input', function() {
            console.log('Searching for:', this.value);
            // Search implementation would go here
        });
    }
    
    // Date range filters
    const dateFrom = document.getElementById('date-from');
    if (dateFrom) {
        dateFrom.addEventListener('change', function() {
            console.log('Date from:', this.value);
            // Filter implementation would go here
        });
    }
    
    const dateTo = document.getElementById('date-to');
    if (dateTo) {
        dateTo.addEventListener('change', function() {
            console.log('Date to:', this.value);
            // Filter implementation would go here
        });
    }
    
    // Work order actions
    const viewBtns = document.querySelectorAll('.view-btn');
    if (viewBtns.length > 0) {
        viewBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('View details for ' + orderId);
                // In a real application, this would open the work order details page
            });
        });
    }
    
    const editBtns = document.querySelectorAll('.edit-btn');
    if (editBtns.length > 0) {
        editBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Edit ' + orderId);
                // In a real application, this would open the edit form
            });
        });
    }
    
    const statusBtns = document.querySelectorAll('.status-btn');
    if (statusBtns.length > 0) {
        statusBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Update status for ' + orderId);
                // In a real application, this would open a status update dialog
            });
        });
    }
    
    const duplicateBtns = document.querySelectorAll('.duplicate-btn');
    if (duplicateBtns.length > 0) {
        duplicateBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('Duplicate ' + orderId);
                // In a real application, this would create a duplicate work order
            });
        });
    }
    
    const archiveBtns = document.querySelectorAll('.archive-btn');
    if (archiveBtns.length > 0) {
        archiveBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                if (confirm('Are you sure you want to archive ' + orderId + '?')) {
                    alert(orderId + ' archived');
                    // In a real application, this would archive the work order
                }
            });
        });
    }
}

// Add event listener for profile button
const profileBtn = document.querySelector('.profile-btn');
if (profileBtn) {
    profileBtn.addEventListener('click', function(event) {
        event.stopPropagation(); // Prevent the click from immediately closing the dropdown
        toggleProfileDropdown();
    });
}; // Close profileBtn event listener
});

// Initialize Proposals Page
function initProposalsPage() {
    // Create proposal button
    const createProposalBtn = document.querySelector('.create-proposal-btn');
    if (createProposalBtn) {
        createProposalBtn.addEventListener('click', function() {
            openModal('createProposalModal');
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('createProposalModal');
        if (event.target === modal) {
            closeModal('createProposalModal');
        }
    });
    
    // Form submission
    const proposalForm = document.getElementById('proposalForm');
    if (proposalForm) {
        proposalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Proposal created successfully!');
            closeModal('createProposalModal');
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            console.log('Status filter changed to: ' + this.value);
            // Filter implementation would go here
        });
    }
    
    const dateFilter = document.getElementById('date-filter');
    if (dateFilter) {
        dateFilter.addEventListener('change', function() {
            console.log('Date filter changed to: ' + this.value);
            // Filter implementation would go here
        });
    }
    
    const searchProposals = document.getElementById('search-proposals');
    if (searchProposals) {
        searchProposals.addEventListener('input', function() {
            console.log('Searching for: ' + this.value);
            // Search implementation would go here
        });
    }
    
    // Action buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Viewing proposal: ' + proposalId);
            // View implementation would go here
        });
    });
    
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Editing proposal: ' + proposalId);
            // Edit implementation would go here
        });
    });
    
    const duplicateButtons = document.querySelectorAll('.duplicate-btn');
    duplicateButtons.forEach(button => {
        button.addEventListener('click', function() {
            const proposalId = this.closest('tr').querySelector('td:first-child').textContent;
            alert('Duplicating proposal: ' + proposalId);
            // Duplicate implementation would go here
        });
    });
}

// Initialize Custom Plan Page
function initCustomPlanPage() {
    // Template selection
    const templateItems = document.querySelectorAll('.template-item');
    if (templateItems.length > 0) {
        templateItems.forEach(item => {
            item.addEventListener('click', function() {
                document.querySelectorAll('.template-item').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
                // In a real application, this would load the selected template
                alert('Template selected: ' + this.querySelector('h4').textContent);
            });
        });
    }
    
    // Component items
    const componentItems = document.querySelectorAll('.component-item');
    if (componentItems.length > 0) {
        componentItems.forEach(item => {
            item.addEventListener('click', function() {
                alert('Component added: ' + this.textContent);
                // In a real application, this would add the component to the plan
            });
        });
    }
    
    // Add component button
    const addComponentBtn = document.querySelector('.add-component-btn');
    if (addComponentBtn) {
        addComponentBtn.addEventListener('click', function() {
            alert('Add new component clicked');
            // In a real application, this would open a component selection modal
        });
    }
    
    // Add timeline item button
    const addTimelineBtn = document.querySelector('.add-timeline-btn');
    if (addTimelineBtn) {
        addTimelineBtn.addEventListener('click', function() {
            alert('Add new timeline item clicked');
            // In a real application, this would open a timeline item form
        });
    }
    
    // Plan action buttons
    const previewBtn = document.querySelector('.preview-btn');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            alert('Preview plan clicked');
            // In a real application, this would show a preview of the plan
        });
    }
    
    const exportBtn = document.querySelector('.export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            alert('Export plan clicked');
            // In a real application, this would export the plan as PDF or other format
        });
    }
    
    // Edit component buttons
    const editComponentBtns = document.querySelectorAll('.edit-component');
    if (editComponentBtns.length > 0) {
        editComponentBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const componentName = this.closest('.component-header').querySelector('h4').textContent;
                alert('Edit component: ' + componentName);
                // In a real application, this would open an edit form for the component
            });
        });
    }
    
    const removeComponentBtns = document.querySelectorAll('.remove-component');
    if (removeComponentBtns.length > 0) {
        removeComponentBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const componentName = this.closest('.component-header').querySelector('h4').textContent;
                if (confirm('Are you sure you want to remove: ' + componentName + '?')) {
                    // In a real application, this would remove the component
                    alert('Component removed');
                }
            });
        });
    }
}

// Initialize Work Order Page
function initWorkOrderPage() {
    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                // In a real application, this would filter the work orders based on the selected tab
                console.log('Tab selected:', tabId);
            });
        });
    }
    
    // Create work order button
    const createOrderBtn = document.querySelector('.create-order-btn');
    if (createOrderBtn) {
        createOrderBtn.addEventListener('click', function() {
            openModal('createOrderModal');
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('createOrderModal');
        if (event.target === modal) {
            closeModal('createOrderModal');
        }
    });
    
    // Form submission
    const workOrderForm = document.getElementById('workOrderForm');
    if (workOrderForm) {
        workOrderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Work order created successfully!');
            closeModal('createOrderModal');
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            console.log('Status filter changed to:', this.value);
            // Filter implementation would go here
        });
    }
    
    const priorityFilter = document.getElementById('priority-filter');
    if (priorityFilter) {
        priorityFilter.addEventListener('change', function() {
            console.log('Priority filter changed to:', this.value);
            // Filter implementation would go here
        });
    }
    
    const searchOrders = document.getElementById('search-orders');
    if (searchOrders) {
        searchOrders.addEventListener('input', function() {
            console.log('Searching for:', this.value);
            // Search implementation would go here
        });
    }
    
    // Date range filters
    const dateFrom = document.getElementById('date-from');
    if (dateFrom) {
        dateFrom.addEventListener('change', function() {
            console.log('Date from:', this.value);
            // Filter implementation would go here
        });
    }
    
    const dateTo = document.getElementById('date-to');
    if (dateTo) {
        dateTo.addEventListener('change', function() {
            console.log('Date to:', this.value);
            // Filter implementation would go here
        });
    }
    
    // Work order actions
    const viewBtns = document.querySelectorAll('.view-btn');
    if (viewBtns.length > 0) {
        viewBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.closest('.work-order-item').querySelector('.order-id').textContent;
                alert('View details for ' + orderId);
                // In a real application, this would open the work order details page
