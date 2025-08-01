# 👥 USER ROLES & WORKFLOW ARCHITECTURE

## 🎭 User Personas & Access Control

### 1. **Super Admin (Pusat)**
**Scope**: Seluruh Platform AJM
**Responsibilities**: 
- Strategic oversight semua PTM
- Master data management
- Platform administration

#### **Access Rights:**
```typescript
interface SuperAdminPermissions {
  universities: ['create', 'read', 'update', 'delete'];
  users: ['create', 'read', 'update', 'delete', 'assign_roles'];
  journals: ['read', 'update', 'moderate'];
  assessments: ['read', 'configure', 'approve'];
  subject_areas: ['create', 'read', 'update', 'delete'];
  assessment_elements: ['create', 'read', 'update', 'delete'];
  development: ['read', 'assign', 'monitor'];
  support: ['read', 'respond', 'escalate'];
  resources: ['create', 'read', 'update', 'delete', 'publish'];
  analytics: ['view_all_universities'];
}
```

#### **Dashboard Features:**
- **📊 Executive Dashboard**: Multi-PTM analytics
- **🏛️ University Management**: CRUD PTM, assign Admin Kampus
- **📚 Master Data**: Subject areas, assessment elements
- **📈 Platform Analytics**: Usage, performance, growth metrics
- **🔧 System Configuration**: Platform settings, integrations

---

### 2. **Admin Kampus**
**Scope**: Universitas Tertentu
**Responsibilities**: 
- Pengelolaan jurnal di universitasnya
- User management internal
- Quality assurance

#### **Access Rights:**
```typescript
interface AdminKampusPermissions {
  users: ['create', 'read', 'update'] & { scope: 'university_only' };
  journals: ['create', 'read', 'update', 'moderate'] & { scope: 'university_only' };
  assessments: ['read', 'review', 'approve'] & { scope: 'university_only' };
  reviewers: ['create', 'read', 'update', 'assign'] & { scope: 'university_only' };
  development: ['read', 'assign', 'monitor'] & { scope: 'university_only' };
  support: ['read', 'respond'] & { scope: 'university_only' };
  resources: ['create', 'read', 'update'] & { scope: 'university_only' };
  analytics: ['view_university_data'];
}
```

#### **Dashboard Features:**
- **📊 University Dashboard**: University-specific metrics
- **👥 User Management**: CRUD pengelola jurnal & reviewer
- **📖 Journal Oversight**: Monitor, review, approve journals
- **🎯 Assignment Management**: Assign reviewers to submissions
- **📞 Support Management**: Handle internal support tickets

---

### 3. **User (Pengelola Jurnal)**
**Scope**: Jurnal yang Dikelola
**Responsibilities**: 
- Manajemen jurnal assigned
- Self-assessment
- Submission pembinaan

#### **Access Rights:**
```typescript
interface UserPermissions {
  profile: ['read', 'update'];
  journals: ['read', 'update'] & { scope: 'assigned_journals_only' };
  assessments: ['create', 'read', 'update'] & { scope: 'own_journals_only' };
  development: ['create', 'read'] & { scope: 'own_submissions_only' };
  support: ['create', 'read', 'update'] & { scope: 'own_tickets_only' };
  resources: ['read'] & { scope: 'published_only' };
  analytics: ['view_journal_data'];
}
```

#### **Dashboard Features:**
- **📊 Journal Dashboard**: Journal-specific metrics
- **📝 Profile Management**: Personal & professional info
- **📖 Journal Management**: Edit journal details, manage content
- **✅ Self-Assessment**: Complete evaluation forms
- **🚀 Development Requests**: Submit pembinaan requests
- **💬 Support Center**: Create and track support tickets

---

### 4. **Reviewer**
**Scope**: Assigned Reviews
**Responsibilities**: 
- Review submissions
- Provide feedback
- Assessment evaluation

#### **Access Rights:**
```typescript
interface ReviewerPermissions {
  profile: ['read', 'update'];
  development: ['read', 'review', 'feedback'] & { scope: 'assigned_only' };
  journals: ['read'] & { scope: 'under_review_only' };
  assessments: ['read', 'evaluate'] & { scope: 'assigned_only' };
  resources: ['read'] & { scope: 'published_only' };
  analytics: ['view_review_statistics'];
}
```

#### **Dashboard Features:**
- **📊 Reviewer Dashboard**: Review workload & statistics
- **📋 Assignment List**: Active & completed reviews
- **🔍 Review Interface**: Detailed review forms
- **📈 Performance Metrics**: Review quality & timeline metrics

---

## 🔄 Workflow Architecture

### **Assessment Workflow**
```mermaid
graph TD
    A[User Creates Assessment] --> B[Draft Status]
    B --> C[User Submits Assessment]
    C --> D[Admin Kampus Reviews]
    D --> E{Review Decision}
    E -->|Approve| F[Assessment Approved]
    E -->|Revision Needed| G[Back to User]
    G --> B
    F --> H[Score Calculated]
    H --> I[Report Generated]
```

### **Development Request Workflow**
```mermaid
graph TD
    A[User Submits Request] --> B[Request Received]
    B --> C[Admin Kampus Reviews]
    C --> D{Admin Decision}
    D -->|Approve| E[Assign Reviewer]
    D -->|Reject| F[Request Rejected]
    E --> G[Reviewer Evaluates]
    G --> H[Feedback Provided]
    H --> I{User Satisfaction}
    I -->|Satisfied| J[Request Completed]
    I -->|Need More Help| K[Additional Review]
    K --> G
```

### **Support Ticket Workflow**
```mermaid
graph TD
    A[User Creates Ticket] --> B[Ticket Open]
    B --> C[Auto-Assignment/Manual]
    C --> D[Admin/Support Responds]
    D --> E{Issue Resolved?}
    E -->|Yes| F[Ticket Closed]
    E -->|No| G[Additional Response]
    G --> D
    F --> H[User Feedback]
```

---

## 🔐 Role-Based Component Examples

### **Role Guard Component**
```typescript
interface RoleGuardProps {
  allowedRoles: UserRole[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
  requireAll?: boolean;
}

const RoleGuard: React.FC<RoleGuardProps> = ({
  allowedRoles,
  children,
  fallback = <div>Access Denied</div>,
  requireAll = false
}) => {
  const { user, profile } = useAuth();
  
  if (!user || !profile) {
    return <div>Loading...</div>;
  }
  
  const hasAccess = requireAll 
    ? allowedRoles.every(role => profile.role === role)
    : allowedRoles.includes(profile.role);
    
  return hasAccess ? <>{children}</> : <>{fallback}</>;
};

// Usage example
<RoleGuard allowedRoles={['super_admin', 'admin_kampus']}>
  <AdminPanel />
</RoleGuard>
```

### **Navigation Based on Role**
```typescript
const getNavigationItems = (userRole: UserRole) => {
  const baseItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/profile', label: 'Profile', icon: User }
  ];
  
  switch (userRole) {
    case 'super_admin':
      return [
        ...baseItems,
        { href: '/admin/universities', label: 'Universities', icon: Building },
        { href: '/admin/users', label: 'Users', icon: Users },
        { href: '/admin/analytics', label: 'Analytics', icon: BarChart }
      ];
      
    case 'admin_kampus':
      return [
        ...baseItems,
        { href: '/admin/journals', label: 'Journals', icon: BookOpen },
        { href: '/admin/users', label: 'Users', icon: Users },
        { href: '/admin/development', label: 'Development', icon: Target }
      ];
      
    case 'user':
      return [
        ...baseItems,
        { href: '/user/journals', label: 'My Journals', icon: BookOpen },
        { href: '/user/assessment', label: 'Assessment', icon: CheckSquare },
        { href: '/user/development', label: 'Development', icon: TrendingUp }
      ];
      
    case 'reviewer':
      return [
        ...baseItems,
        { href: '/reviewer/assignments', label: 'Assignments', icon: Clipboard },
        { href: '/reviewer/history', label: 'History', icon: History }
      ];
      
    default:
      return baseItems;
  }
};
```

### **Data Access Patterns**
```typescript
// University-scoped data access
const useUniversityJournals = () => {
  const { profile } = useAuth();
  
  return useQuery({
    queryKey: ['journals', 'university', profile?.university_id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('journals')
        .select('*')
        .eq('university_id', profile?.university_id);
        
      if (error) throw error;
      return data;
    },
    enabled: !!profile?.university_id
  });
};

// User-scoped data access
const useMyJournals = () => {
  const { profile } = useAuth();
  
  return useQuery({
    queryKey: ['journals', 'my', profile?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('journal_managers')
        .select(`
          journal_id,
          journals (*)
        `)
        .eq('user_id', profile?.id)
        .eq('is_active', true);
        
      if (error) throw error;
      return data;
    },
    enabled: !!profile?.id
  });
};
```
