SELECT s.first_name , s.last_name , mg.name as gender_name , s.birth_date , c.room_name
FROM classroom_students cs 
INNER JOIN students s 
ON cs.student_id  = s.id
INNER JOIN classrooms c 
ON cs.classroom_id  = c.id 
INNER JOIN master_gender mg
ON s.gender_id = mg.id 
WHERE TIMESTAMPDIFF(YEAR, s.birth_date, CURDATE()) BETWEEN 10 AND 12
AND mg.code = 'M';