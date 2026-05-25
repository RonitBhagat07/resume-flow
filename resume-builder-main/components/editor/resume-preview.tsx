'use client'

import React from 'react'

export function ResumePreview({ resume }: any) {
  const primaryColor = resume.settings?.primary_color || '#3b82f6'
  const fontFamily = resume.settings?.font_family || 'Geist'

  return (
    <div id="resume-preview" className="p-8 bg-white text-black" style={{ fontFamily }}>
      {/* Header */}
      <div className="mb-6 pb-6 border-b-2" style={{ borderColor: primaryColor }}>
        <h1 className="text-4xl font-bold mb-1">{resume.personal_info?.full_name || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          {resume.personal_info?.email && (
            <span>{resume.personal_info.email}</span>
          )}
          {resume.personal_info?.phone && (
            <span>{resume.personal_info.phone}</span>
          )}
          {resume.personal_info?.location && (
            <span>{resume.personal_info.location}</span>
          )}
        </div>
        {resume.personal_info?.summary && (
          <p className="mt-3 text-sm leading-relaxed">
            {resume.personal_info.summary}
          </p>
        )}
      </div>

      {/* Education */}
      {resume.education && resume.education.length > 0 && (
        <div className="mb-6">
          <h2
            className="text-xl font-bold mb-3 uppercase tracking-wide"
            style={{ color: primaryColor }}
          >
            Education
          </h2>
          <div className="space-y-3">
            {resume.education.map((edu: any) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{edu.school}</h3>
                    <p className="text-sm text-gray-600">
                      {edu.degree}
                      {edu.field_of_study && ` in ${edu.field_of_study}`}
                    </p>
                  </div>
                  {edu.start_date && (
                    <span className="text-sm text-gray-600">
                      {new Date(edu.start_date).getFullYear()}
                      {edu.end_date && ` - ${new Date(edu.end_date).getFullYear()}`}
                    </span>
                  )}
                </div>
                {edu.description && (
                  <p className="text-sm mt-1 text-gray-700">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {resume.experience && resume.experience.length > 0 && (
        <div className="mb-6">
          <h2
            className="text-xl font-bold mb-3 uppercase tracking-wide"
            style={{ color: primaryColor }}
          >
            Experience
          </h2>
          <div className="space-y-3">
            {resume.experience.map((exp: any) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{exp.position}</h3>
                    <p className="text-sm text-gray-600">{exp.company}</p>
                  </div>
                  {exp.start_date && (
                    <span className="text-sm text-gray-600">
                      {new Date(exp.start_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                      })}
                      {exp.end_date &&
                        ` - ${new Date(exp.end_date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                        })}`}
                    </span>
                  )}
                </div>
                {exp.location && (
                  <p className="text-xs text-gray-600">{exp.location}</p>
                )}
                {exp.description && (
                  <p className="text-sm mt-1 text-gray-700">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {resume.skills && resume.skills.length > 0 && (
        <div className="mb-6">
          <h2
            className="text-xl font-bold mb-3 uppercase tracking-wide"
            style={{ color: primaryColor }}
          >
            Skills
          </h2>
          <div className="space-y-2">
            {resume.skills.map((skill: any) => (
              <div key={skill.id}>
                {skill.category && (
                  <p className="font-semibold text-sm mb-1">{skill.category}</p>
                )}
                {skill.skills && (
                  <p className="text-sm text-gray-700">
                    {Array.isArray(skill.skills)
                      ? skill.skills.join(', ')
                      : skill.skills}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {resume.projects && resume.projects.length > 0 && (
        <div className="mb-6">
          <h2
            className="text-xl font-bold mb-3 uppercase tracking-wide"
            style={{ color: primaryColor }}
          >
            Projects
          </h2>
          <div className="space-y-3">
            {resume.projects.map((project: any) => (
              <div key={project.id}>
                <h3 className="font-semibold">{project.title}</h3>
                {project.description && (
                  <p className="text-sm text-gray-700 mt-1">
                    {project.description}
                  </p>
                )}
                {project.technologies && (
                  <p className="text-xs text-gray-600 mt-1">
                    {Array.isArray(project.technologies)
                      ? project.technologies.join(', ')
                      : project.technologies}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {resume.languages && resume.languages.length > 0 && (
        <div className="mb-6">
          <h2
            className="text-xl font-bold mb-3 uppercase tracking-wide"
            style={{ color: primaryColor }}
          >
            Languages
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {resume.languages.map((lang: any) => (
              <div key={lang.id} className="text-sm">
                <span className="font-semibold">{lang.language}</span>
                {lang.proficiency && (
                  <span className="text-gray-600"> - {lang.proficiency}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {resume.certifications && resume.certifications.length > 0 && (
        <div>
          <h2
            className="text-xl font-bold mb-3 uppercase tracking-wide"
            style={{ color: primaryColor }}
          >
            Certifications
          </h2>
          <div className="space-y-2">
            {resume.certifications.map((cert: any) => (
              <div key={cert.id} className="text-sm">
                <span className="font-semibold">{cert.name}</span>
                {cert.issuer && (
                  <span className="text-gray-600"> - {cert.issuer}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
