'use server';
/**
 * @fileOverview A Genkit flow for generating AI voice for the user's pet.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import wav from 'wav';

const PetSpeechInputSchema = z.object({
  text: z.string().describe("The text the pet should speak."),
  petType: z.enum(['Bloomie', 'Sparky', 'Misty']).describe("The type of pet to determine voice profile.")
});

export type PetSpeechInput = z.infer<typeof PetSpeechInputSchema>;

export async function petSpeech(input: PetSpeechInput) {
  return petSpeechFlow(input);
}

const petSpeechFlow = ai.defineFlow(
  {
    name: 'petSpeechFlow',
    inputSchema: PetSpeechInputSchema,
    outputSchema: z.object({ media: z.string() }),
  },
  async (input) => {
    try {
      // Map pet types to different voices
      const voiceName = input.petType === 'Sparky' ? 'Algenib' : 
                        input.petType === 'Misty' ? 'Achernar' : 'Cas';

      const { media } = await ai.generate({
        model: googleAI.model('gemini-2.5-flash-preview-tts'),
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
        prompt: input.text,
      });

      if (!media) throw new Error('no media returned');

      const audioBuffer = Buffer.from(
        media.url.substring(media.url.indexOf(',') + 1),
        'base64'
      );

      return {
        media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
      };
    } catch (error) {
      console.error("Genkit Speech Error:", error);
      throw error;
    }
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
