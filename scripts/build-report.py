from pathlib import Path
import html
import re

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak
)

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "docs" / "INFORME.md"
OUTPUT = ROOT / "docs" / "Informe_Proyecto_Gestion_de_Cursos.pdf"

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(
    name="ReportTitle", parent=styles["Title"], fontName="Helvetica-Bold",
    fontSize=20, leading=25, alignment=TA_CENTER, textColor=colors.HexColor("#12344A"),
    spaceAfter=16
))
styles.add(ParagraphStyle(
    name="ReportMeta", parent=styles["Normal"], fontSize=9.5, leading=14,
    alignment=TA_CENTER, textColor=colors.HexColor("#526779"), spaceAfter=4
))
styles.add(ParagraphStyle(
    name="Section", parent=styles["Heading2"], fontName="Helvetica-Bold",
    fontSize=13, leading=17, textColor=colors.HexColor("#147F75"),
    spaceBefore=13, spaceAfter=6, keepWithNext=True
))
styles.add(ParagraphStyle(
    name="Subsection", parent=styles["Heading3"], fontName="Helvetica-Bold",
    fontSize=10.5, leading=14, textColor=colors.HexColor("#12344A"),
    spaceBefore=8, spaceAfter=4, keepWithNext=True
))
styles.add(ParagraphStyle(
    name="BodyReport", parent=styles["BodyText"], fontName="Helvetica",
    fontSize=9, leading=13.5, textColor=colors.HexColor("#293D4C"),
    alignment=TA_LEFT, spaceAfter=6
))
styles.add(ParagraphStyle(
    name="BulletReport", parent=styles["BodyReport"], leftIndent=14,
    firstLineIndent=-8, spaceAfter=3
))
styles.add(ParagraphStyle(
    name="TableHead", parent=styles["BodyReport"], fontName="Helvetica-Bold",
    fontSize=8, leading=10, textColor=colors.white, spaceAfter=0
))
styles.add(ParagraphStyle(
    name="TableCell", parent=styles["BodyReport"], fontSize=7.5,
    leading=10, spaceAfter=0
))

def inline_markup(value: str) -> str:
    value = html.escape(value, quote=False)
    value = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", value)
    value = re.sub(r"`([^`]+)`", r'<font name="Courier">\1</font>', value)
    value = re.sub(
        r"\[([^\]]+)\]\((https?://[^)]+)\)",
        r'<link href="\2" color="#147F75">\1</link>', value
    )
    return value

def split_table_row(line: str):
    return [cell.strip() for cell in line.strip().strip("|").split("|")]

def footer(canvas, doc):
    canvas.saveState()
    width, height = A4
    canvas.setStrokeColor(colors.HexColor("#DCE5EA"))
    canvas.setLineWidth(0.5)
    canvas.line(18 * mm, 15 * mm, width - 18 * mm, 15 * mm)
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(colors.HexColor("#718392"))
    canvas.drawString(18 * mm, 10 * mm, "AulaCursos · Universidad de Guayaquil")
    canvas.drawRightString(width - 18 * mm, 10 * mm, f"Página {doc.page}")
    canvas.restoreState()

lines = SOURCE.read_text(encoding="utf-8").splitlines()
story = []
paragraph_buffer = []
first_heading = True

def flush_paragraph():
    if paragraph_buffer:
        story.append(Paragraph(inline_markup(" ".join(paragraph_buffer)), styles["BodyReport"]))
        paragraph_buffer.clear()

index = 0
while index < len(lines):
    line = lines[index].strip()

    if not line:
        flush_paragraph()
        index += 1
        continue

    if line.startswith("|") and index + 1 < len(lines) and re.match(r"\s*\|?\s*:?-{3,}", lines[index + 1]):
        flush_paragraph()
        raw_rows = [split_table_row(line)]
        index += 2
        while index < len(lines) and lines[index].strip().startswith("|"):
            raw_rows.append(split_table_row(lines[index].strip()))
            index += 1
        table_data = []
        for row_number, row in enumerate(raw_rows):
            style = styles["TableHead"] if row_number == 0 else styles["TableCell"]
            table_data.append([Paragraph(inline_markup(cell), style) for cell in row])
        widths = [490 / len(table_data[0])] * len(table_data[0])
        table = Table(table_data, colWidths=widths, repeatRows=1, hAlign="LEFT")
        table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#12344A")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("BACKGROUND", (0, 1), (-1, -1), colors.HexColor("#F5F8FA")),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#F3F7F9")]),
            ("GRID", (0, 0), (-1, -1), 0.35, colors.HexColor("#DCE5EA")),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 6),
            ("RIGHTPADDING", (0, 0), (-1, -1), 6),
            ("TOPPADDING", (0, 0), (-1, -1), 6),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ]))
        story.extend([table, Spacer(1, 7)])
        continue

    if line.startswith("# "):
        flush_paragraph()
        title = line[2:].strip()
        story.append(Spacer(1, 24))
        story.append(Paragraph(inline_markup(title), styles["ReportTitle"]))
        story.append(Spacer(1, 8))
        if first_heading:
            first_heading = False
        index += 1
        continue

    if line.startswith("## "):
        flush_paragraph()
        story.append(Paragraph(inline_markup(line[3:]), styles["Section"]))
        index += 1
        continue

    if line.startswith("### "):
        flush_paragraph()
        story.append(Paragraph(inline_markup(line[4:]), styles["Subsection"]))
        index += 1
        continue

    if line.startswith("- "):
        flush_paragraph()
        story.append(Paragraph("• " + inline_markup(line[2:]), styles["BulletReport"]))
        index += 1
        continue

    paragraph_buffer.append(line)
    index += 1

flush_paragraph()

doc = SimpleDocTemplate(
    str(OUTPUT), pagesize=A4, rightMargin=18 * mm, leftMargin=18 * mm,
    topMargin=18 * mm, bottomMargin=22 * mm,
    title="Proyecto integrador: Sistema web de gestión de cursos",
    author="Ariel Alejandro Mera Cedeño y Ángel Geovanny Cedeño Medina"
)
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print(f"PDF generado: {OUTPUT}")
