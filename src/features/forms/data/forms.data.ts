/**
 * forms.data.js
 * ----------------------------------------------------------------------------
 * STATIC data for the Forms page (HR Services > Forms).
 * Later this file is replaced by an API call in features/hr-services/services/.
 * Keep the same shape and the page will not need to change.
 *
 * COLORS: each department has ONE color (FORM_CATEGORIES below). The stat card
 * number, the active filter chip and every form card of that department use it.
 *
 * TO CHANGE X, EDIT Y
 *   - Add / remove a department      -> FORM_CATEGORIES
 *   - Change a department's color    -> `color` in FORM_CATEGORIES (6-digit hex)
 *   - Add a form                     -> FORMS (copy one object)
 *   - Change a form's icon           -> `icon` (must exist in FORM_ICONS,
 *                                       see components/FormCard.jsx)
 *   - Make the download work (later) -> fill `fileUrl` with the real file link
 * ----------------------------------------------------------------------------
 */

// ===== Departments (drive the stat cards, filter chips and card colors) =====
import { getDepartmentColor, pickDepartments } from "@/constants/departments";

// ===== Departments shown on the Forms page, in this order =====
export const FORM_CATEGORIES = pickDepartments(["HR", "Finance", "IT", "Legal", "Operations"]);

// Kept under the old name so FormCard keeps working
export const getCategoryColor = getDepartmentColor;

// ===== Forms =====
export const FORMS = [
    {
        id: "leave-application",
        title: "Leave Application Form",
        description: "Request annual, sick, or personal leave",
        category: "HR",
        size: "124 KB",
        updated: "May 2026",
        icon: "FileText",
        fileUrl: null,
    },
    {
        id: "performance-review",
        title: "Performance Review Form",
        description: "Mid-year and annual performance self-assessment",
        category: "HR",
        size: "210 KB",
        updated: "Apr 2026",
        icon: "FileCheck",
        fileUrl: null,
    },
    {
        id: "onboarding-checklist",
        title: "Onboarding Checklist",
        description: "New employee onboarding steps and requirements",
        category: "HR",
        size: "87 KB",
        updated: "Mar 2026",
        icon: "FileBadge",
        fileUrl: null,
    },
    {
        id: "remote-work-agreement",
        title: "Remote Work Agreement",
        description: "Formal work-from-home arrangement request",
        category: "HR",
        size: "156 KB",
        updated: "Jun 2026",
        icon: "FileEdit",
        fileUrl: null,
    },
    {
        id: "training-request",
        title: "Training Request Form",
        description: "Request approval for external training or certification",
        category: "HR",
        size: "74 KB",
        updated: "Feb 2026",
        icon: "FileClock",
        fileUrl: null,
    },
    {
        id: "expense-reimbursement",
        title: "Expense Reimbursement Form",
        description: "Submit business expenses for reimbursement",
        category: "Finance",
        size: "98 KB",
        updated: "Jan 2026",
        icon: "FileSpreadsheet",
        fileUrl: null,
    },
    {
        id: "budget-request",
        title: "Budget Request Form",
        description: "Request budget allocation for a project or department",
        category: "Finance",
        size: "112 KB",
        updated: "Mar 2026",
        icon: "FileText",
        fileUrl: null,
    },
    {
        id: "it-equipment-request",
        title: "IT Equipment Request",
        description: "Request new hardware, software, or peripherals",
        category: "IT",
        size: "65 KB",
        updated: "Apr 2026",
        icon: "FileText",
        fileUrl: null,
    },
    {
        id: "software-access-request",
        title: "Software Access Request",
        description: "Request access to internal tools or third-party software",
        category: "IT",
        size: "58 KB",
        updated: "May 2026",
        icon: "FileBadge",
        fileUrl: null,
    },
    {
        id: "nda",
        title: "NDA — Non-Disclosure Agreement",
        description: "Standard NDA for contractors and partners",
        category: "Legal",
        size: "189 KB",
        updated: "Nov 2025",
        icon: "FileEdit",
        fileUrl: null,
    },
    {
        id: "vendor-contract",
        title: "Vendor Contract Template",
        description: "Standard vendor agreement template for procurement",
        category: "Legal",
        size: "234 KB",
        updated: "Dec 2025",
        icon: "FileCheck",
        fileUrl: null,
    },
    {
        id: "incident-report",
        title: "Incident Report Form",
        description: "Document workplace incidents or safety concerns",
        category: "Operations",
        size: "91 KB",
        updated: "Feb 2026",
        icon: "FileText",
        fileUrl: null,
    },
];