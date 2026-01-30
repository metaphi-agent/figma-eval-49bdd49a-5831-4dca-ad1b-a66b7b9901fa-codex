import * as React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/blocks/AppShell'

const DashboardPage = React.lazy(() => import('./pages/DashboardPage'))
const InvoiceListPage = React.lazy(() => import('./pages/InvoiceListPage'))
const CreateInvoicePage = React.lazy(() => import('./pages/CreateInvoicePage'))
const ScheduleListPage = React.lazy(() => import('./pages/ScheduleListPage'))
const CalendarPage = React.lazy(() => import('./pages/CalendarPage'))
const CalendarDayPage = React.lazy(() => import('./pages/CalendarDayPage'))
const CalendarYearPage = React.lazy(() => import('./pages/CalendarYearPage'))
const TaskListPage = React.lazy(() => import('./pages/TaskListPage'))
const TaskBoardPage = React.lazy(() => import('./pages/TaskBoardPage'))
const TaskTimelinePage = React.lazy(() => import('./pages/TaskTimelinePage'))
const ProductAnalyticsPage = React.lazy(() => import('./pages/ProductAnalyticsPage'))
const AddProductPage = React.lazy(() => import('./pages/AddProductPage'))
const CustomerListPage = React.lazy(() => import('./pages/CustomerListPage'))
const AddCustomerPage = React.lazy(() => import('./pages/AddCustomerPage'))
const ChatPage = React.lazy(() => import('./pages/ChatPage'))
const LoginPage = React.lazy(() => import('./pages/LoginPage'))
const SignupPage = React.lazy(() => import('./pages/SignupPage'))
const RecoverPage = React.lazy(() => import('./pages/RecoverPage'))
const ConfirmPage = React.lazy(() => import('./pages/ConfirmPage'))

function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center text-sm font-semibold text-[color:var(--color-muted)]">
      Loading…
    </div>
  )
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="surface p-10">
      <div className="text-2xl font-extrabold">{title}</div>
      <div className="mt-2 text-sm font-semibold text-[color:var(--color-muted)]">This screen is not present in the Figma frames.</div>
    </div>
  )
}

export default function App() {
  return (
    <React.Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/recover" element={<RecoverPage />} />
        <Route path="/confirm" element={<ConfirmPage />} />

        <Route element={<AppShell />}>
          <Route path="/" element={<DashboardPage />} />

          <Route path="/analytics" element={<Navigate to="/analytics/products" replace />} />
          <Route path="/analytics/products" element={<ProductAnalyticsPage />} />
          <Route path="/analytics/products/new" element={<AddProductPage />} />

          <Route path="/invoice" element={<InvoiceListPage />} />
          <Route path="/invoice/new" element={<CreateInvoicePage />} />

          <Route path="/schedule" element={<ScheduleListPage />} />

          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/calendar/day" element={<CalendarDayPage />} />
          <Route path="/calendar/year" element={<CalendarYearPage />} />

          <Route path="/tasks/list" element={<TaskListPage />} />
          <Route path="/tasks/board" element={<TaskBoardPage />} />
          <Route path="/tasks/timeline" element={<TaskTimelinePage />} />

          <Route path="/customers" element={<CustomerListPage />} />
          <Route path="/customers/new" element={<AddCustomerPage />} />

          <Route path="/messages" element={<ChatPage />} />

          <Route path="/notification" element={<Placeholder title="Notification" />} />
          <Route path="/settings" element={<Placeholder title="Settings" />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </React.Suspense>
  )
}
