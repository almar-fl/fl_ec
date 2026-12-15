/**
 * policies.data.js
 * ----------------------------------------------------------------------------
 * STATIC data for the Policies page (HR Services > Policies).
 * Later this file is replaced by an API call in features/hr-services/services/.
 * Keep the same shape and the page will not need to change.
 *
 * COLORS come from the department (see departments.data.js): the top border,
 * badge, icon, chevron and both buttons of a policy card all use it.
 *
 * TO CHANGE X, EDIT Y
 *   - Departments shown / their order -> POLICY_CATEGORIES
 *   - Add a policy                    -> POLICIES (copy one object)
 *   - Show the yellow UPDATED badge   -> `updated: true`
 *   - Make "Learn more" work (later)  -> fill `fileUrl` with the real link
 * ----------------------------------------------------------------------------
 */

import { pickDepartments } from "@/constants/departments";

// ===== Departments on this page (the first 4 with policies get a stat card) =====
export const POLICY_CATEGORIES = pickDepartments(["HR", "IT", "Legal", "Finance", "Operations"]);

// ===== Policies =====
export const POLICIES = [
    {
        id: "work-from-home",
        title: "Work From Home Policy",
        description:
            "Employees may work remotely up to 3 days per week with manager approval. Core hours of 10 AM–3 PM must be observed in your local timezone.",
        category: "HR",
        date: "Jun 1, 2026",
        version: "v3.2",
        updated: true,
        fileUrl: null,
    },
    {
        id: "code-of-conduct",
        title: "Code of Conduct",
        description:
            "EmployeeConnect is committed to a respectful, inclusive, and professional work environment for all employees, contractors, and partners.",
        category: "HR",
        date: "Mar 15, 2026",
        version: "v2.0",
        updated: false,
        fileUrl: null,
    },
    {
        id: "information-security",
        title: "Information Security Policy",
        description:
            "Defines how company data, devices and accounts must be protected, including password rules, multi-factor authentication and reporting of suspicious activity.",
        category: "IT",
        date: "Apr 10, 2026",
        version: "v4.1",
        updated: true,
        fileUrl: null,
    },
    {
        id: "acceptable-use",
        title: "Acceptable Use Policy",
        description:
            "Explains what is allowed when using company laptops, networks, email and software, and what is considered misuse of company resources.",
        category: "IT",
        date: "Jan 20, 2026",
        version: "v2.3",
        updated: false,
        fileUrl: null,
    },
    {
        id: "data-privacy",
        title: "Data Privacy Policy",
        description:
            "Describes how personal data of employees, clients and partners is collected, stored, shared and deleted, in line with applicable data protection laws.",
        category: "Legal",
        date: "May 5, 2026",
        version: "v3.0",
        updated: true,
        fileUrl: null,
    },
    {
        id: "anti-corruption",
        title: "Anti-Bribery & Corruption Policy",
        description:
            "Sets out the rules on gifts, hospitality and dealings with third parties, and how to report any suspected bribery or conflict of interest.",
        category: "Legal",
        date: "Feb 12, 2026",
        version: "v1.5",
        updated: false,
        fileUrl: null,
    },
    {
        id: "expense-travel",
        title: "Expense & Travel Policy",
        description:
            "Covers what business expenses can be claimed, spending limits for travel and meals, and the approval and reimbursement process.",
        category: "Finance",
        date: "Jan 8, 2026",
        version: "v2.1",
        updated: false,
        fileUrl: null,
    },
    {
        id: "health-safety",
        title: "Health & Safety Policy",
        description:
            "Outlines workplace safety responsibilities, emergency procedures, evacuation routes and how to report incidents or unsafe conditions.",
        category: "Operations",
        date: "Dec 1, 2025",
        version: "v1.8",
        updated: false,
        fileUrl: null,
    },
];