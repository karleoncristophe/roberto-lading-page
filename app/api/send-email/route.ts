import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { from_name, from_email, project_type, message } = body;

    // Validar campos obrigatórios
    if (!from_name || !from_email || !message) {
      return NextResponse.json(
        { error: 'Nome, email e mensagem são obrigatórios' },
        { status: 400 }
      );
    }

    console.log('📧 Novo contato recebido:');
    console.log('👤 Nome:', from_name);
    console.log('📧 Email:', from_email);
    console.log('🎯 Projeto:', project_type);
    console.log('💬 Mensagem:', message);
    console.log('📅 Data:', new Date().toLocaleString('pt-BR'));

    // Verificar se a API key está configurada
    if (!process.env.RESEND_API_KEY) {
      console.error('❌ RESEND_API_KEY não configurada no .env.local');
      throw new Error('API key do Resend não configurada. Crie o arquivo .env.local com RESEND_API_KEY');
    }

    // Envio de email via Resend
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Roberto GameDev',
        to: [''],
        replyTo: from_email,
        subject: `🎮 Novo Contato - ${project_type || 'Geral'} - ${from_name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8f9fa; padding: 20px;">
            <div style="background: white; border-radius: 10px; padding: 30px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #8b5cf6; margin: 0; font-size: 28px;">🎮 Roberto GameDev</h1>
                <p style="color: #666; margin: 10px 0 0 0;">Novo contato recebido</p>
              </div>
              
              <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <h3 style="color: #333; margin-top: 0; border-bottom: 2px solid #8b5cf6; padding-bottom: 10px;">📋 Informações do Contato</h3>
                
                <div style="margin-bottom: 15px;">
                  <strong style="color: #8b5cf6;">👤 Nome:</strong>
                  <span style="color: #333; margin-left: 10px;">${from_name}</span>
                </div>
                
                <div style="margin-bottom: 15px;">
                  <strong style="color: #8b5cf6;">📧 Email:</strong>
                  <span style="color: #333; margin-left: 10px;">${from_email}</span>
                </div>
                
                <div style="margin-bottom: 15px;">
                  <strong style="color: #8b5cf6;">🎯 Tipo de Projeto:</strong>
                  <span style="color: #333; margin-left: 10px;">${project_type || 'Não especificado'}</span>
                </div>
              </div>
              
              <div style="background: white; border: 1px solid #ddd; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <h3 style="color: #333; margin-top: 0; border-bottom: 2px solid #8b5cf6; padding-bottom: 10px;">💬 Mensagem</h3>
                <div style="line-height: 1.6; color: #555; white-space: pre-wrap;">${message}</div>
              </div>
              
              <div style="text-align: center; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 14px;">
                <p>📅 Enviado em: ${new Date().toLocaleString('pt-BR')}</p>
                <p>🌐 Enviado através do site: robertogamedev.com</p>
                <p style="margin-top: 20px;">
                  <a href="https://wa.me/5538933006918?text=Olá! Recebi seu contato pelo site." 
                     style="background: #25D366; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                    💬 Responder via WhatsApp
                  </a>
                </p>
              </div>
            </div>
          </div>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const errorData = await emailResponse.text();
      console.error('Erro do Resend:', errorData);
      
      if (emailResponse.status === 401) {
        throw new Error('API key do Resend não configurada. Verifique o arquivo .env.local');
      }
      
      throw new Error(`Erro ao enviar email: ${emailResponse.status} - ${errorData}`);
    }

    const emailResult = await emailResponse.json();
    console.log('✅ Email enviado com sucesso:', emailResult.id);

    return NextResponse.json(
      { message: 'Email enviado com sucesso!' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Erro ao enviar email:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor. Tente novamente.' },
      { status: 500 }
    );
  }
}
