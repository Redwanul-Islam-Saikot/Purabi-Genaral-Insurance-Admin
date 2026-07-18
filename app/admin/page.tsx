import { redirect } from 'next/navigation';

export default function AdminPage() {
  // এই ফাংশনটি স্বয়ংক্রিয়ভাবে আপনাকে হিরো-ব্যানার পেজে পাঠিয়ে দেবে
  redirect('/admin/hero-banner');
}