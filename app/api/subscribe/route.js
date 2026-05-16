import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes('@')) {
      return Response.json({ error: 'Email inválido' }, { status: 400 })
    }

    // Guardar en Supabase
    const { error: dbError } = await supabase
      .from('leads')
      .insert([{ email }])

    if (dbError) {
      // Si ya existe el mail, igual mandamos el PDF (no rompemos la experiencia)
      if (!dbError.code === '23505') {
        console.error('DB Error:', dbError)
        return Response.json({ error: 'Error al guardar' }, { status: 500 })
      }
    }

    // Mandar email con Resend
    const { error: emailError } = await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to: email,
      subject: '🎁 Acá están tus 9 herramientas — Langboost',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin:0;padding:0;background:#050a24;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#050a24;padding:40px 20px;">
            <tr>
              <td align="center">
                <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">
                  
                  <!-- Logo -->
                  <tr>
                    <td align="center" style="padding-bottom:32px;">
                      <span style="color:#f7a00a;font-size:26px;font-weight:800;letter-spacing:-0.5px;">Langboost</span>
                    </td>
                  </tr>

                  <!-- Card principal -->
                  <tr>
                    <td style="background:#0d1535;border-radius:16px;padding:40px 36px;">
                      
                      <p style="color:#f7a00a;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin:0 0 16px;">Tu recurso gratuito</p>
                      
                      <h1 style="color:#ffffff;font-size:28px;font-weight:800;line-height:1.2;margin:0 0 20px;">
                        9 herramientas que todo profe de idiomas debería usar
                      </h1>
                      
                      <p style="color:#8892b0;font-size:16px;line-height:1.6;margin:0 0 32px;">
                        Las recopilamos después de 3 años trabajando con más de 500 profes. Están pensadas para tus clases, tus alumnos y para ahorrar tiempo.
                      </p>

                      <!-- Botón descarga -->
                      <table cellpadding="0" cellspacing="0" style="margin:0 auto 32px;">
                        <tr>
                          <td align="center" style="background:#f7a00a;border-radius:10px;">
                            <a href="${process.env.PDF_PUBLIC_URL}" 
                               style="display:inline-block;padding:16px 36px;color:#050a24;font-size:16px;font-weight:800;text-decoration:none;letter-spacing:-0.3px;">
                              📥 Descargar PDF gratis
                            </a>
                          </td>
                        </tr>
                      </table>

                      <p style="color:#8892b0;font-size:14px;line-height:1.6;margin:0;border-top:1px solid #1a2444;padding-top:24px;">
                        Si tenés alguna pregunta o querés saber más sobre Langboost, respondé este mail y con gusto te ayudo.
                      </p>

                    </td>
                  </tr>

                  <!-- CTA Langboost -->
                  <tr>
                    <td style="background:#0a65ff;border-radius:12px;padding:28px 36px;margin-top:16px;" valign="top">
                      <p style="color:#ffffff;font-size:15px;font-weight:700;margin:0 0 8px;">¿Querés ir más allá?</p>
                      <p style="color:rgba(255,255,255,0.8);font-size:14px;margin:0 0 20px;line-height:1.5;">
                        En Langboost te mostramos cómo estructurar tu negocio, conseguir alumnos y dejar de vender por hora.
                      </p>
                      <a href="https://langboost.com" 
                         style="display:inline-block;background:#f7a00a;color:#050a24;padding:12px 24px;border-radius:8px;font-weight:800;font-size:14px;text-decoration:none;">
                        Entrá a Langboost →
                      </a>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td align="center" style="padding-top:32px;">
                      <p style="color:#3d4f7c;font-size:13px;margin:0;">
                        © 2025 Langboost · <a href="mailto:hola@langboost.com" style="color:#3d4f7c;">hola@langboost.com</a>
                      </p>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `
    })

    if (emailError) {
      console.error('Email Error:', emailError)
      return Response.json({ error: 'Error al enviar el email' }, { status: 500 })
    }

    return Response.json({ success: true })

  } catch (err) {
    console.error('Unexpected error:', err)
    return Response.json({ error: 'Error interno' }, { status: 500 })
  }
}
