import ExcelJS from 'exceljs';
import PDFDocument from 'pdfkit';
import { UserModel } from '../users/user.model.js';

export async function exportLeaderboardExcel(req, res) {
  const users = await UserModel.find().sort({ points: -1 }).limit(50);
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Leaderboard');

  sheet.columns = [
    { header: 'الترتيب', key: 'rank', width: 10 },
    { header: 'الاسم', key: 'fullName', width: 30 },
    { header: 'الدور', key: 'role', width: 25 },
    { header: 'النقاط', key: 'points', width: 15 },
    { header: 'المستوى', key: 'level', width: 15 },
  ];

  users.forEach((user, index) => {
    sheet.addRow({ rank: index + 1, ...user.toObject() });
  });

  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename="leaderboard.xlsx"');
  await workbook.xlsx.write(res);
  res.end();
}

export async function exportExecutivePdf(req, res) {
  const topUsers = await UserModel.find().sort({ points: -1 }).limit(10);

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'inline; filename="delta-plus-report.pdf"');

  const doc = new PDFDocument({ margin: 40 });
  doc.pipe(res);
  doc.fontSize(18).text('Delta Plus - تقرير الأداء التنفيذي', { align: 'right' });
  doc.moveDown();

  topUsers.forEach((user, i) => {
    doc.fontSize(12).text(`${i + 1}. ${user.fullName} | ${user.role} | ${user.points} نقطة`, { align: 'right' });
  });

  doc.end();
}
