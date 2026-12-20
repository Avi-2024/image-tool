import { test, expect } from '@playwright/test';

for (const width of [375, 1280]) {
  test('compress and inspect a file at '+width+'px', async ({page})=>{
    await page.setViewportSize({width,height:810});
    await page.goto('/compress-image/');
    await expect(page.locator('html')).toHaveAttribute('data-converter-hydrated','true');
    const checker=page.getByLabel('Choose saved image to check');
    await expect(checker).toBeHidden();
    const kb=page.getByLabel('Target file size in KB');
    await kb.fill('');
    await kb.pressSequentially('25');
    await expect(kb).toHaveValue('25');
    const data=await page.evaluate(()=>{
      const c=document.createElement('canvas');
      c.width=320;c.height=200;
      const ctx=c.getContext('2d')!;
      ctx.fillStyle='#4262af';ctx.fillRect(0,0,320,200);
      return c.toDataURL().split(',')[1];
    });
    await page.locator('#converter input[type=file]').first().setInputFiles({name:'sample.png',mimeType:'image/png',buffer:Buffer.from(data,'base64')});
    await page.getByRole('button',{name:'Compress images',exact:true}).click();
    await page.getByRole('button',{name:/Compare before and after sample/}).click();
    const panel=page.getByRole('dialog',{name:'Compare image quality'});
    await expect(panel).toBeVisible();
    await expect.poll(()=>panel.locator('img').evaluateAll(imgs=>imgs.filter(el=>(el as HTMLImageElement).naturalWidth>0).length)).toBe(2);
    expect(await panel.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1);
    await panel.getByRole('button',{name:'Original',exact:true}).click();
    await expect(panel.getByRole('slider')).toHaveValue('100');
    await panel.getByRole('button',{name:'Compressed',exact:true}).click();
    await expect(panel.getByRole('slider')).toHaveValue('0');
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await page.locator('summary').filter({hasText:'Check a saved image'}).click();
    await expect(checker).toBeVisible();
  });
}
