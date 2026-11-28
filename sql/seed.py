import random, datetime as dt
random.seed(7)
today=dt.date(2026,11,28)
out=[]
q=lambda s:"'"+str(s).replace("'","''")+"'"
boys="أحمد محمد محمود مصطفى يوسف عمر علي إبراهيم كريم خالد حسن حسام طارق زياد مازن آدم ياسين سيف باسم هشام عبدالله مروان شريف تامر ماجد".split()
girls="سارة منى نور فاطمة مريم هدى ياسمين آية رنا دينا ملك جنى لينا سلمى مي إيمان هبة نادين رودينا بسمة شهد حبيبة ريم جود".split()
fam="السيد عبدالرحمن حسين فتحي سعد منصور رمضان عيسى شحاتة الشريف نصر عوض صلاح زكي جاد عثمان فؤاد بدوي خليل مرسي الجمال البنا عامر".split()
out.append("truncate teachers,rooms,groups,students,enrollments,attendance,payments,exams,exam_scores,expenses restart identity cascade;")
teachers=[("أ. محمود الشناوي","رياضيات",'percent',45,"01012345601"),("أ. هبة عبدالحميد","لغة إنجليزية",'percent',40,"01123456702"),("د. أحمد فؤاد","فيزياء",'percent',45,"01223456803"),("أ. منى السيد","كيمياء",'percent',40,"01553456904"),("أ. سامي رضوان","لغة عربية",'fixed',6000,"01063457005"),("أ. ياسمين جلال","أحياء",'percent',40,"01173457106")]
for t in teachers:
    out.append(f"insert into teachers(name,subject,pay_type,pay_value,phone) values({q(t[0])},{q(t[1])},{q(t[2])},{t[3]},{q(t[4])});")
rooms=[("قاعة 1 (الكبرى)",30),("قاعة 2",20),("قاعة 3",20),("قاعة المختبر",16)]
for r in rooms: out.append(f"insert into rooms(name,capacity) values({q(r[0])},{r[1]});")
# name, subject, grade, teacher idx(1-based), room, days, start,end, fee, cap, color
G=[("رياضيات 3 ثانوي - مجموعة أ","رياضيات","الثالث الثانوي",1,1,[6,1,3],"16:00","18:00",450,24,"#6366f1"),
("رياضيات 2 ثانوي","رياضيات","الثاني الثانوي",1,2,[0,2],"14:00","16:00",350,20,"#8b5cf6"),
("فيزياء 3 ثانوي","فيزياء","الثالث الثانوي",3,1,[0,2],"18:30","20:30",450,24,"#0ea5e9"),
("كيمياء 3 ثانوي","كيمياء","الثالث الثانوي",4,4,[6,3],"18:30","20:30",400,16,"#10b981"),
("إنجليزي 2 ثانوي","لغة إنجليزية","الثاني الثانوي",2,3,[6,1],"14:00","15:30",300,20,"#f59e0b"),
("إنجليزي 3 إعدادي","لغة إنجليزية","الثالث الإعدادي",2,3,[0,2],"16:30","18:00",250,20,"#ec4899"),
("لغة عربية 3 ثانوي","لغة عربية","الثالث الثانوي",5,2,[6,2],"16:00","17:30",300,20,"#ef4444"),
("أحياء 3 ثانوي","أحياء","الثالث الثانوي",6,2,[1,4],"18:30","20:00",350,20,"#14b8a6"),
("رياضيات 3 إعدادي","رياضيات","الثالث الإعدادي",1,3,[6,1],"12:00","13:30",250,20,"#3b82f6"),
("فيزياء 2 ثانوي","فيزياء","الثاني الثانوي",3,4,[1,4],"15:00","16:30",350,16,"#a855f7")]
for g in G:
    days="'{"+",".join(map(str,g[5]))+"}'"
    out.append(f"insert into groups(name,subject,grade,teacher_id,room_id,days,start_time,end_time,fee,capacity,color) values({q(g[0])},{q(g[1])},{q(g[2])},{g[3]},{g[4]},{days},{q(g[6])},{q(g[7])},{g[8]},{g[9]},{q(g[10])});")
grades=["الثالث الثانوي","الثاني الثانوي","الثالث الإعدادي"]
schools=["مدرسة النصر الثانوية","مدرسة الشهيد أحمد حمدي","مدرسة السلام الإعدادية","مدرسة المستقبل الخاصة","مدرسة الفتح الثانوية"]
S=[];used=set()
while len(S)<86:
    male=random.random()<0.55
    n=random.choice(boys if male else girls)+" "+random.choice(fam)+" "+random.choice(boys)
    if n in used: continue
    used.add(n)
    gr=random.choices(grades,[5,3,3])[0]
    joined=dt.date(2026,9,1)+dt.timedelta(days=random.choice([0,0,0,1,2,3,5,8,12,15,20,35,50,60]))
    if len(S)<25: joined=dt.date(2026,random.choice([6,7,8]),random.randint(1,28))
    S.append(dict(id=len(S)+1,name=n,grade=gr,joined=joined,phone=f"01{random.choice([0,1,2,5])}{random.randint(10000000,99999999)}",pp=f"01{random.choice([0,1,2,5])}{random.randint(10000000,99999999)}",pn=random.choice(boys)+" "+n.split()[1],school=random.choice(schools)))
for s in S:
    out.append(f"insert into students(code,name,phone,parent_name,parent_phone,grade,school,joined_at,status) values({q('S-%04d'%s['id'])},{q(s['name'])},{q(s['phone'])},{q(s['pn'])},{q(s['pp'])},{q(s['grade'])},{q(s['school'])},{q(s['joined'])},'active');")
gmap={}
for i,g in enumerate(G,1): gmap.setdefault(g[2],[]).append(i)
E=[]
cap={i:0 for i in range(1,len(G)+1)}
for s in S:
    gs=gmap[s['grade']]
    k=random.choice([1,2,2,3]) if len(gs)>1 else 1
    pick=random.sample(gs,min(k,len(gs)))
    for gi in pick:
        if cap[gi]>=G[gi-1][9]-1: continue
        cap[gi]+=1
        E.append((s['id'],gi,s['joined']))
        out.append(f"insert into enrollments(student_id,group_id,started_on) values({s['id']},{gi},{q(s['joined'])});")
# attendance past 6 weeks excluding today
start=today-dt.timedelta(days=42)
strength={s['id']:random.choice([0.97,0.93,0.9,0.85,0.8,0.7,0.6]) for s in S}
rows=[]
d=start
while d<today:
    wd=(d.weekday()+1)%7  # Sunday=0
    for gi,g in enumerate(G,1):
        if wd in g[5]:
            for sid,g2,j in E:
                if g2==gi and j<=d:
                    r=random.random(); p=strength[sid]
                    st='present' if r<p else ('late' if r<p+0.04 else ('excused' if r<p+0.06 else 'absent'))
                    rows.append((gi,sid,d,st))
    d+=dt.timedelta(days=1)
out.append("insert into attendance(group_id,student_id,date,status) values "+",".join(f"({a},{b},{q(c)},{q(e)})" for a,b,c,e in rows)+";")
# payments Jun..Nov
pay=[]
months=[dt.date(2026,m,1) for m in range(6,12)]
for sid,gi,j in E:
    fee=G[gi-1][8]
    for m in months:
        if j>dt.date(m.year,m.month,28): continue
        last = m.month==11
        prob = 0.66 if last else (0.9 if m.month>=9 else 0.85)
        if random.random()<prob:
            amt=fee
            if random.random()<0.08: amt=fee//2
            day=random.randint(1,min(26,28)) if not last else random.randint(1,27)
            pd=dt.datetime(m.year,m.month,day,random.randint(15,21),random.randint(0,59))
            pay.append((sid,gi,m,amt,random.choices(['cash','transfer','wallet'],[7,1,2])[0],pd))
pay.sort(key=lambda x:x[5])
out.append("insert into payments(student_id,group_id,month,amount,method,paid_at) values "+",".join(f"({a},{b},{q(c)},{d_},{q(e)},{q(f.isoformat(' '))})" for a,b,c,d_,e,f in pay)+";")
# exams
ex=[]
for gi in range(1,len(G)+1):
    for t,off in [("اختبار شهري - أكتوبر",40),("اختبار قصير 1",20),("اختبار شهري - نوفمبر",5)]:
        ex.append((gi,t,today-dt.timedelta(days=off)))
for i,(gi,t,d) in enumerate(ex,1):
    out.append(f"insert into exams(group_id,title,date,max_score) values({gi},{q(t)},{q(d)},{50 if 'قصير' in t else 100});")
sc=[]
for i,(gi,t,d) in enumerate(ex,1):
    mx=50 if 'قصير' in t else 100
    for sid,g2,j in E:
        if g2==gi and j<=d:
            base=min(1,max(0.2,random.gauss(strength[sid]*0.85,0.1)))
            sc.append((i,sid,round(mx*base)))
out.append("insert into exam_scores(exam_id,student_id,score) values "+",".join(f"({a},{b},{c})" for a,b,c in sc)+";")
exp=[]
for m in months:
    exp+= [("إيجار",8000,m.replace(day=1),"إيجار المقر"),("كهرباء ومياه",random.randint(900,1500),m.replace(day=5),""),("إنترنت",450,m.replace(day=7),""),("نظافة",1200,m.replace(day=10),""),("رواتب إدارة",7000,m.replace(day=28),"سكرتارية ومتابعة")]
    if m.month in (8,9,10): exp.append(("دعاية وإعلانات",random.randint(1500,3500),m.replace(day=12),"إعلانات فيسبوك"))
exp.append(("أدوات ومطبوعات",2300,dt.date(2026,10,3),"ملازم وطباعة"))
exp.append(("صيانة",800,dt.date(2026,11,9),"صيانة تكييف"))
out.append("insert into expenses(category,amount,date,note) values "+",".join(f"({q(a)},{b},{q(c)},{q(d_)})" for a,b,c,d_ in exp)+";")
out.append("insert into settings(key,value) values('center','{\"name\":\"مركز دارسي التعليمي\",\"phone\":\"01000000000\",\"address\":\"القاهرة - مدينة نصر\",\"currency\":\"ج.م\"}') on conflict(key) do update set value=excluded.value;")
out.append("insert into settings(key,value) values('demo','true') on conflict(key) do update set value=excluded.value;")
print("\n".join(out))
