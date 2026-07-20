export default function DashboardFooter() {
	return (
		<footer className="mt-9 w-full border-t border-slate-900/10 py-6">
			<p className="text-center font-mono text-[11.2px] tracking-[0.896px] text-slate-400 uppercase">
				© {new Date().getFullYear()} Peplogix · Physician-Gated Clinical Peptide Procurement
			</p>
		</footer>
	);
}
