import {
  Activity, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Award, BarChart3, Bell, BookOpen,
  Bookmark, Brain, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, Clock3, Cloud, Computer, Compass, CreditCard, Download,
  AlertCircle, Circle, FileText, Flame, Globe2, GraduationCap, Home, Info, Languages, Laptop, Lightbulb, ListChecks, Lock,
  LogOut, Menu, MessageCircle, Monitor, Moon, MoreHorizontal, Layers, Play, Plus, RefreshCw,
  Search, Settings, Shield, ShieldCheck, Signal, Sparkles, Sprout, Target, Timer, Trophy, TrendingUp, User,
  Users, X, Zap, Calculator, NotebookPen, ClipboardCheck, Smartphone, Mail, Eye,
  EyeOff, SlidersHorizontal, ExternalLink, CalendarCheck, CircleUserRound, LayoutDashboard,
} from 'lucide-react'

export const iconMap = {
  Activity, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Award, BarChart3, Bell, BookOpen,
  Bookmark, Brain, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, Clock3, Cloud, Computer, Compass, CreditCard, Download,
  AlertCircle, Circle, FileText, Flame, Globe2, GraduationCap, Home, Info, Languages, Laptop, Lightbulb, ListChecks, Lock,
  LogOut, Menu, MessageCircle, Monitor, Moon, MoreHorizontal, Layers, Play, Plus, RefreshCw,
  Search, Settings, Shield, ShieldCheck, Signal, Sparkles, Sprout, Target, Timer, Trophy, TrendingUp, User,
  Users, X, Zap, Calculator, NotebookPen, ClipboardCheck, Smartphone, Mail, Eye,
  EyeOff, SlidersHorizontal, ExternalLink, CalendarCheck, CircleUserRound, LayoutDashboard,
}
export function Icon({ name, size = 18, strokeWidth = 1.8, className = '' }) {
  const Component = iconMap[name] || CircleHelp
  return <Component size={size} strokeWidth={strokeWidth} className={className} />
}
