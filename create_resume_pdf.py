from fpdf import FPDF

class PDF(FPDF):
    def header(self):
        pass
    def footer(self):
        self.set_y(-12)
        self.set_font('Helvetica', 'I', 8)
        self.cell(0, 10, f'Page {self.page_no()}', align='C')

pdf = PDF()
pdf.add_page()
pdf.set_margins(15, 15, 15)
pdf.set_auto_page_break(auto=True, margin=15)

# Name & Title
pdf.set_font('Helvetica', 'B', 18)
pdf.set_text_color(15, 23, 42)
pdf.cell(0, 8, 'SWANAND DHAKTOD', new_x="LMARGIN", new_y="NEXT")

pdf.set_font('Helvetica', 'B', 10)
pdf.set_text_color(37, 99, 235)
pdf.cell(0, 6, 'Data Engineer | GCP Certified | Python, SQL & Cloud Data Pipelines', new_x="LMARGIN", new_y="NEXT")

pdf.set_font('Helvetica', '', 9)
pdf.set_text_color(71, 85, 105)
pdf.cell(0, 5, 'Pune, Maharashtra, India | dhaktods@gmail.com | linkedin.com/in/swanand-dhaktod', new_x="LMARGIN", new_y="NEXT")
pdf.ln(3)
pdf.set_draw_color(226, 232, 240)
pdf.line(15, pdf.get_y(), 195, pdf.get_y())
pdf.ln(4)

def add_heading(title):
    pdf.set_font('Helvetica', 'B', 11)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 6, title.upper(), new_x="LMARGIN", new_y="NEXT")
    pdf.set_draw_color(37, 99, 235)
    pdf.line(15, pdf.get_y(), 195, pdf.get_y())
    pdf.ln(3)

# Summary
add_heading('Summary')
pdf.set_font('Helvetica', '', 9)
pdf.set_text_color(51, 65, 85)
pdf.multi_cell(180, 5, (
    "GCP Certified Data Engineer with experience building scalable ETL pipelines and cloud-based data solutions "
    "using Python, SQL, PySpark and BigQuery. Skilled in designing data transformation workflows, automating "
    "orchestration with Apache Airflow and Terraform, and implementing data validation and quality frameworks across "
    "enterprise-scale platforms. Adept at translating complex business requirements into efficient, production-ready "
    "data engineering solutions."
), new_x="LMARGIN", new_y="NEXT")
pdf.ln(3)

# Skills
add_heading('Technical Skills')
skills = [
    ("Programming Languages", "Python, SQL"),
    ("Cloud Platforms", "Google Cloud Platform (GCP), BigQuery, Cloud Storage, Cloud Functions, AWS"),
    ("Data Engineering", "ETL Pipelines, PySpark (Apache Spark), Data Modeling, Data Warehousing, Data Transformation, Data Validation, Batch & Stream Processing"),
    ("Orchestration & DevOps", "Apache Airflow, Workflow Automation, Terraform, CI/CD, GitHub Actions, Docker"),
    ("Databases & Tools", "Informatica, Git, GitHub, REST APIs"),
    ("Visualization", "Tableau, Grafana")
]
for cat, val in skills:
    pdf.set_font('Helvetica', 'B', 9)
    pdf.set_text_color(15, 23, 42)
    pdf.write(5, f"{cat}: ")
    pdf.set_font('Helvetica', '', 9)
    pdf.set_text_color(51, 65, 85)
    pdf.write(5, f"{val}\n")
pdf.ln(3)

# Experience
add_heading('Professional Experience')

# ZS
pdf.set_font('Helvetica', 'B', 10)
pdf.set_text_color(15, 23, 42)
pdf.cell(110, 5, 'ZS Associates - Data Engineer', new_x="RIGHT", new_y="TOP")
pdf.set_font('Helvetica', 'I', 8.5)
pdf.set_text_color(100, 116, 139)
pdf.cell(0, 5, 'Pune, India | 02/2026 - Present', new_x="LMARGIN", new_y="NEXT")

pdf.set_font('Helvetica', '', 8.8)
pdf.set_text_color(51, 65, 85)
zs_list = [
    "Build and configure ETL pipelines within ZS's proprietary Incentive Compensation platform, automating data transformation and payout-calculation workflows for enterprise sales operations.",
    "Translate complex business rules into scalable data transformation logic, converting client requirements into production-ready pipeline configurations.",
    "Implement data validation, reconciliation, monitoring and quality-check frameworks across multi-stage pipelines; conduct workflow analysis to optimize pipeline efficiency."
]
for item in zs_list:
    pdf.multi_cell(180, 4.5, f"- {item}", new_x="LMARGIN", new_y="NEXT")
pdf.ln(2)

# TCS
pdf.set_font('Helvetica', 'B', 10)
pdf.set_text_color(15, 23, 42)
pdf.cell(110, 5, 'Tata Consultancy Services (TCS) - Data Engineer', new_x="RIGHT", new_y="TOP")
pdf.set_font('Helvetica', 'I', 8.5)
pdf.set_text_color(100, 116, 139)
pdf.cell(0, 5, 'Noida / Thane, India | 10/2024 - 02/2026', new_x="LMARGIN", new_y="NEXT")

pdf.set_font('Helvetica', '', 8.8)
pdf.set_text_color(51, 65, 85)
tcs_list = [
    "Re-architected a legacy Java-based data pipeline into a scalable Python solution using multithreading, multiprocessing, PySpark, and optimized BigQuery queries, improving pipeline efficiency by up to 40% while reducing scheduled execution time by up to 4 hours.",
    "Processed batch and streaming data using Cloud Dataflow, Dataproc, and Pub/Sub while leveraging Docker, IAM, and Cloud Monitoring/Logging to deliver secure, scalable enterprise data processing solutions.",
    "Automated infrastructure provisioning and CI/CD pipelines using Terraform and GitHub Actions, reducing manual deployment effort and improving release reliability."
]
for item in tcs_list:
    pdf.multi_cell(180, 4.5, f"- {item}", new_x="LMARGIN", new_y="NEXT")
pdf.ln(2)

# Delphi Analytics
pdf.set_font('Helvetica', 'B', 10)
pdf.set_text_color(15, 23, 42)
pdf.cell(110, 5, 'Delphi Analytics - Data Analyst Intern', new_x="RIGHT", new_y="TOP")
pdf.set_font('Helvetica', 'I', 8.5)
pdf.set_text_color(100, 116, 139)
pdf.cell(0, 5, 'Nagpur, India | 05/2024 - 07/2024', new_x="LMARGIN", new_y="NEXT")

pdf.set_font('Helvetica', '', 8.8)
pdf.set_text_color(51, 65, 85)
delphi_list = [
    "Automated educational reporting workflows using Apache Airflow, applying Python and SQL for data processing, API integration and ETL operations to improve operational efficiency.",
    "Developed Grafana dashboards to present operational metrics and business insights."
]
for item in delphi_list:
    pdf.multi_cell(180, 4.5, f"- {item}", new_x="LMARGIN", new_y="NEXT")
pdf.ln(3)

# Education & Certifications
add_heading('Education & Certifications')
pdf.set_font('Helvetica', 'B', 9.5)
pdf.set_text_color(15, 23, 42)
pdf.cell(110, 5, 'B.Tech - Electronics and Telecommunication', new_x="RIGHT", new_y="TOP")
pdf.set_font('Helvetica', 'I', 8.5)
pdf.set_text_color(100, 116, 139)
pdf.cell(0, 5, '2021 - 2024', new_x="LMARGIN", new_y="NEXT")
pdf.set_font('Helvetica', '', 8.5)
pdf.set_text_color(71, 85, 105)
pdf.cell(0, 4, 'St. Vincent Pallotti College of Engineering & Technology, RTMNU', new_x="LMARGIN", new_y="NEXT")
pdf.ln(2)

certs = [
    "Google Cloud - Professional Data Engineer (Issued Aug 2025)",
    "Google Cloud - Associate Cloud Engineer (Issued Jun 2025)",
    "AWS Fundamentals Specialization (Coursera, Issued Apr 2023)",
    "Databases & SQL for Data Science with Python (Coursera, Issued Mar 2023)",
    "100 Days of Code: Complete Python Pro Bootcamp (Udemy, Issued Aug 2022)"
]
pdf.set_font('Helvetica', 'B', 9)
pdf.set_text_color(15, 23, 42)
pdf.cell(0, 5, 'Certifications:', new_x="LMARGIN", new_y="NEXT")
pdf.set_font('Helvetica', '', 8.5)
pdf.set_text_color(51, 65, 85)
for cert in certs:
    pdf.cell(0, 4.5, f"* {cert}", new_x="LMARGIN", new_y="NEXT")

pdf.output('C:\\Users\\dhakt\\.gemini\\antigravity\\scratch\\swanand-portfolio\\Swanand_Dhaktod_Data_Engineer.pdf')
print("Resume PDF generated successfully!")
