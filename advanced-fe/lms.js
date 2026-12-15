(async function(){
const $=window.jQuery;if(!$){console.error('Trang chưa có jQuery. Hãy nạp jQuery trước.');return;}
const assignments=$('.modtype_assign');
console.log('BÀI NỘP THỨ 5:',assignments.eq(4).find('.instancename').text().trim()||'Không đủ 5 bài hoặc selector chưa phù hợp');
const rows=[];const sections=$('li.section, section.course-section, li.course-section').filter(function(){return $(this).find('.sectionname, .section-title, [data-for="section_title"]').length>0});
for(const section of sections.toArray()){
 const s=$(section),name=s.find('.sectionname, .section-title, [data-for="section_title"]').first().text().trim();const items=s.find('.modtype_assign');
 if(!items.length){rows.push({ 'Chủ đề':name,'Có bài tập':'Không','Bài tập':'—','Deadline':'—'});continue;}
 for(const item of items.toArray()){
 const a=$(item),title=a.find('.instancename').text().trim(),link=a.find('a[href*="/mod/assign/view.php"]').first().attr('href');let deadline='Không tìm thấy ngày hạn';
 try{const response=await fetch(link,{credentials:'same-origin'});if(!response.ok)throw Error(response.status);const doc=$('<div>').append($.parseHTML(await response.text(),document,false));const label=doc.find('th,dt,strong,b').filter(function(){return /^(due date|due|hạn nộp|ngày đến hạn|ngày hết hạn|đến hạn)\s*:?$/i.test($(this).text().trim())}).first();const value=label.is('dt')?label.next('dd').text():label.closest('tr').find('td').last().text()||label.parent().text();if(value.trim())deadline=value.trim();else {const dates=doc.find('[data-region="activity-dates"]').text().trim();const match=dates.match(/(?:Due|Hạn nộp|Ngày đến hạn|Đến hạn)\s*:\s*([^\n]+)/i);if(match)deadline=match[1].trim();}}catch(e){deadline='Không đọc được trang bài tập';}
 rows.push({'Chủ đề':name,'Có bài tập':'Có','Bài tập':title,'Deadline':deadline});
 }
}
console.table(rows);if(!sections.length)console.warn('Không tìm thấy chủ đề; cần kiểm tra cấu trúc LMS thực tế.');
})();
