import DashboardCard from '../components/dashboard-card';
import { kpis, leaderboard, pendingApprovals } from '../lib/mock-data';

export default function DashboardPage() {
  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>Delta Plus | نظام إدارة العمل والتحفيز</h1>
          <p className="muted">لوحة تحكم احترافية لدعم الإنتاجية، الشفافية، والتحفيز العادل.</p>
        </div>
        <button className="primary-btn">+ إنشاء مهمة جديدة</button>
      </header>

      <section className="grid kpi-grid">
        {kpis.map((item) => (
          <DashboardCard key={item.title} {...item} />
        ))}
      </section>

      <section className="grid two-cols">
        <article className="panel">
          <h2>لوحة الترتيب (Leaderboard)</h2>
          <table>
            <thead>
              <tr>
                <th>الترتيب</th>
                <th>الموظف</th>
                <th>الدور</th>
                <th>النقاط</th>
                <th>المستوى</th>
                <th>الشارة</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((row) => (
                <tr key={row.rank}>
                  <td>{row.rank}</td>
                  <td>{row.name}</td>
                  <td>{row.role}</td>
                  <td>{row.points}</td>
                  <td>{row.level}</td>
                  <td>{row.badge}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>

        <article className="panel">
          <h2>المهام بانتظار الاعتماد</h2>
          <div className="list">
            {pendingApprovals.map((task) => (
              <div key={task.id} className="list-item">
                <div>
                  <strong>{task.task}</strong>
                  <p className="muted">{task.id} • {task.assignee}</p>
                </div>
                <div className="tags">
                  <span className="chip">{task.priority}</span>
                  <span className="chip muted-chip">{task.due}</span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel">
        <h2>تصميم النظام والميزات</h2>
        <ul>
          <li>إدارة صلاحيات كاملة حسب الدور (المدير العام، المالي، مدير المشاريع، مساعده، قائد فريق، الفنيون).</li>
          <li>نظام أهداف يومية/أسبوعية/شهرية مع مكافآت نقطية متوازنة.</li>
          <li>إشعارات فورية وأرشيف Audit Log كامل لأي إجراء حساس.</li>
          <li>تقارير PDF وExcel للأداء الفردي والجماعي والتنفيذي.</li>
          <li>واجهة عربية RTL متجاوبة مع الموبايل والكمبيوتر.</li>
        </ul>
      </section>
    </main>
  );
}
