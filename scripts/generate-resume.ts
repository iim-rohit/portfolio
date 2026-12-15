import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import PDFDocument from 'pdfkit'
import { portfolio } from '../src/data/portfolio'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outputPath = path.join(
  __dirname,
  '..',
  'public',
  'Rohit-Kumar-Resume.pdf',
)

const { person, skills, projects, education, certification } = portfolio
const skillItems = Object.values(skills).flat()
const degreeLine = education[0]?.degree ?? 'B.Tech in Information Technology'

const doc = new PDFDocument({
  size: 'A4',
  margin: 0,
  info: {
    Title: `${person.name} - Resume`,
    Author: person.name,
    Subject: person.role,
    Keywords: skillItems.map((skill) => skill.name).join(', '),
  },
})

fs.mkdirSync(path.dirname(outputPath), { recursive: true })
doc.pipe(fs.createWriteStream(outputPath))

const pageWidth = doc.page.width
const pageHeight = doc.page.height
const margin = 48
const contentWidth = pageWidth - margin * 2

const colors = {
  ink: '#090B10',
  body: '#30362F',
  muted: '#687064',
  faint: '#8B9387',
  lime: '#C5F36A',
  accent: '#4D6A12',
  line: '#E3E7DC',
  headerText: '#F3F3EC',
}

// Header
doc.rect(0, 0, pageWidth, 158).fill(colors.ink)
doc.save()
doc.fillOpacity(0.22)
doc.circle(pageWidth - 45, 10, 120).fill(colors.lime)
doc.circle(30, 165, 100).fill(colors.lime)
doc.restore()

doc
  .fillColor(colors.headerText)
  .font('Helvetica-Bold')
  .fontSize(30)
  .text(person.name.toUpperCase(), margin, 34, { characterSpacing: 1.2 })

doc
  .fillColor(colors.lime)
  .font('Helvetica')
  .fontSize(10)
  .text(person.role.toUpperCase(), margin, 75, { characterSpacing: 1.1 })

doc
  .fillColor('#C9CFC5')
  .fontSize(8.8)
  .text(
    `${person.email}  ·  ${person.phone}  ·  ${person.location}`,
    margin,
    100,
    { width: contentWidth - 80 },
  )

doc
  .fillColor(colors.lime)
  .fontSize(8.2)
  .text(
    `${person.status}  ·  ${degreeLine}`,
    margin,
    117,
    { width: contentWidth - 80 },
  )

doc
  .roundedRect(pageWidth - 108, 36, 60, 60, 14)
  .lineWidth(1)
  .fillAndStroke('#11150E', colors.lime)
doc
  .fillColor(colors.lime)
  .font('Helvetica-Bold')
  .fontSize(20)
  .text(person.initials, pageWidth - 108, 56, { width: 60, align: 'center' })

let y = 184

function sectionTitle(title: string) {
  doc.rect(margin, y + 1, 3, 9).fill(colors.lime)
  doc
    .fillColor(colors.accent)
    .font('Helvetica-Bold')
    .fontSize(8)
    .text(title, margin + 9, y, { characterSpacing: 1.5 })

  doc
    .strokeColor(colors.line)
    .lineWidth(0.7)
    .moveTo(margin, y + 14)
    .lineTo(pageWidth - margin, y + 14)
    .stroke()

  y += 23
}

// Profile
sectionTitle('PROFILE')
doc
  .fillColor(colors.body)
  .font('Helvetica')
  .fontSize(9.1)
  .text(person.aboutDescription, margin, y, {
    width: contentWidth,
    lineGap: 2.2,
  })
y = doc.y + 14

// Skills
sectionTitle('TECHNICAL SKILLS')
const skillLine = Object.entries(skills)
  .map(([category, items]) => `${category}: ${items.map((s) => s.name).join(', ')}`)
  .join('   |   ')

doc
  .fillColor(colors.ink)
  .font('Helvetica-Bold')
  .fontSize(9.2)
  .text(skillLine, margin, y, { width: contentWidth, lineGap: 2 })
y = doc.y + 15

// Projects
sectionTitle('PROJECTS')
projects.forEach((project) => {
  doc
    .fillColor(colors.ink)
    .font('Helvetica-Bold')
    .fontSize(9.4)
    .text(project.title, margin, y, { width: contentWidth })

  doc
    .fillColor(colors.accent)
    .font('Helvetica')
    .fontSize(7.8)
    .text(project.techStack.join(' · ').toUpperCase(), margin, y + 13, {
      width: contentWidth,
      characterSpacing: 0.5,
    })

  doc
    .fillColor(colors.body)
    .font('Helvetica')
    .fontSize(8.6)
    .text(project.description, margin, y + 26, {
      width: contentWidth,
      lineGap: 1.5,
    })

  y = doc.y + 12
})

y += 1

// Education
sectionTitle('EDUCATION')
education.forEach((item) => {
  doc
    .fillColor(colors.ink)
    .font('Helvetica-Bold')
    .fontSize(9.2)
    .text(item.degree, margin, y, { width: contentWidth - 115 })

  doc
    .fillColor(colors.muted)
    .font('Helvetica')
    .fontSize(8.2)
    .text(item.period, pageWidth - margin - 100, y + 0.5, {
      width: 100,
      align: 'right',
    })

  const meta = [item.institution, item.location].filter(Boolean).join('  ·  ')

  doc
    .fillColor(colors.body)
    .fontSize(8.3)
    .text(meta, margin, y + 13, { width: contentWidth })

  y = doc.y + 9
})

y += 1

// Certification
sectionTitle('CERTIFICATION')
doc
  .fillColor(colors.ink)
  .font('Helvetica-Bold')
  .fontSize(9.2)
  .text(certification.title, margin, y, { width: contentWidth })

doc
  .fillColor(colors.body)
  .font('Helvetica')
  .fontSize(8.4)
  .text(certification.issuer, margin, y + 13, {
    width: contentWidth,
  })

// Footer
doc
  .rect(margin, pageHeight - 58, 42, 2)
  .fill(colors.lime)

doc
  .fillColor(colors.faint)
  .font('Helvetica')
  .fontSize(7.4)
  .text(`${person.name}  ·  ${person.role}`, margin, pageHeight - 45, {
    width: contentWidth,
    align: 'left',
  })

doc
  .fillColor(colors.muted)
  .text(`${person.email}  ·  ${person.phone}`, margin, pageHeight - 45, {
    width: contentWidth,
    align: 'right',
  })

doc.end()
console.log(`Resume written to ${outputPath}`)
