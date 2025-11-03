import { useState } from 'react'
import { Calendar } from "./Calendar"
import { Form } from "./Form"
import { AddEvent } from './AddEvent'
import { Get } from './Get'
import { GetSelect } from './GetSelect'

export const Main = () => {

  const [name, setName] = useState()
  const [color, setColor] = useState()
  const [lcolor, setLcolor] = useState()
  const [flag, setFlag] = useState(false)


  const create = () => {
    basicCalender.style.n = name
    basicCalender.style.l = lcolor
    basicCalender.style.c = color
    const str = JSON.stringify(basicCalender)
    localStorage.setItem(name, str)
    setFlag(true)
  }

  const [basicCalender, setBasicCalender] = useState(
    {//אוביקט- אחד המאפינים-מערך של חודשים
      style: { n: name, c: color, l: lcolor },
      Month: [
        {
          name: "תשרי",
          Days: [
            { date: "א", dayOfweak: 3, events: [{ type: "🍯", text: "א דראש השנה" }] },
            { date: "ב", dayOfweak: 4, events: [{ type: "🍯", text: "ב דראש השנה" }] },
            { date: "ג", dayOfweak: 5, events: [{ type: "❌", text: "צום גדליה" }] },
            { date: "ד", dayOfweak: 6, events: [] },
            { date: "ה", dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: "ו", dayOfweak: 1, events: [] },
            { date: "ז", dayOfweak: 2, events: [] },
            { date: "ח", dayOfweak: 3, events: [] },
            { date: "ט", dayOfweak: 4, events: [] },
            { date: "י", dayOfweak: 5, events: [{ type: "📖", text: "יום כיפור" }] },
            { date: "יא", dayOfweak: 6, events: [] },
            { date: "יב", dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: "יג", dayOfweak: 1, events: [] },
            { date: "יד", dayOfweak: 2, events: [] },
            { date: "טו", dayOfweak: 3, events: [{ type: "🌿", text: "חג הסוכות" }] },
            { date: "טז", dayOfweak: 4, events: [{ type: "🌿", text: "חוהמ סוכות" }] },
            { date: "יז", dayOfweak: 5, events: [{ type: "🌿", text: "חוהמ סוכות" }] },
            { date: "יח", dayOfweak: 6, events: [{ type: "🌿", text: "חוהמ סוכות" }] },
            { date: "יט", dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }, { type: "🌿", text: "חוהמ סוכות" }] },
            { date: "כ", dayOfweak: 1, events: [{ type: "🌿", text: "חוהמ סוכות" }] },
            { date: "כא", dayOfweak: 2, events: [{ type: "🌿", text: "הושענא רבה" }] },
            { date: "כב", dayOfweak: 3, events: [{ type: "🕍", text: "שמחת תורה" }] },
            { date: "כג", dayOfweak: 4, events: [] },
            { date: "כד", dayOfweak: 5, events: [] },
            { date: "כה", dayOfweak: 6, events: [] },
            { date: "כו", dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: "כז", dayOfweak: 1, events: [] },
            { date: "כח", dayOfweak: 2, events: [] },
            { date: "כט", dayOfweak: 3, events: [] },
            { date: "ל", dayOfweak: 4, events: [{ type: "🌙", text: "א דראש חודש חשוון" }] }]
        },
        {
          name: "חשוון",
          Days: [
            { date: "א", dayOfweak: 5, events: [{ type: "🌙", text: "ב דראש חודש חשוון" }] },
            { date: "ב", dayOfweak: 6, events: [] },
            { date: "ג", dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: "ד", dayOfweak: 1, events: [] },
            { date: "ה", dayOfweak: 2, events: [] },
            { date: "ו", dayOfweak: 3, events: [] },
            { date: "ז", dayOfweak: 4, events: [{ type: "🌧️", text: "משיב הרוח" }] },
            { date: "ח", dayOfweak: 5, events: [] },
            { date: "ט", dayOfweak: 6, events: [] },
            { date: "י", dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: "יא", dayOfweak: 1, events: [{ type: "🌳", text: "יום פטירת רחל אמנו" }] },
            { date: "יב", dayOfweak: 2, events: [] },
            { date: "יג", dayOfweak: 3, events: [] },
            { date: "יד", dayOfweak: 4, events: [] },
            { date: "טו", dayOfweak: 5, events: [] },
            { date: "טז", dayOfweak: 6, events: [] },
            { date: "יז", dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: "יח", dayOfweak: 1, events: [] },
            { date: "יט", dayOfweak: 2, events: [] },
            { date: "כ", dayOfweak: 3, events: [] },
            { date: "כא", dayOfweak: 4, events: [] },
            { date: "כב", dayOfweak: 5, events: [] },
            { date: "כג", dayOfweak: 6, events: [] },
            { date: "כד", dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: "כה", dayOfweak: 1, events: [] },
            { date: "כו", dayOfweak: 2, events: [] },
            { date: "כז", dayOfweak: 3, events: [] },
            { date: "כח", dayOfweak: 4, events: [] },
            { date: "כט", dayOfweak: 5, events: [] },
          ]
        }, {
          name: 'כסלו',
          Days: [
            { date: "א", dayOfweak: 6, events: [{ type: "🌙", text: "ראש חודש כסליו" }] },
            { date: "ב", dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'ג', dayOfweak: 1, events: [] },
            { date: 'ד', dayOfweak: 2, events: [] },
            { date: 'ה', dayOfweak: 3, events: [] },
            { date: 'ו', dayOfweak: 4, events: [] },
            { date: 'ז', dayOfweak: 5, events: [] },
            { date: 'ח', dayOfweak: 6, events: [] },
            { date: 'ט', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'י', dayOfweak: 1, events: [] },
            { date: 'יא', dayOfweak: 2, events: [] },
            { date: 'יב', dayOfweak: 3, events: [] },
            { date: 'יג', dayOfweak: 4, events: [] },
            { date: 'יד', dayOfweak: 5, events: [] },
            { date: 'טו', dayOfweak: 6, events: [] },
            { date: 'טז', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'יז', dayOfweak: 1, events: [] },
            { date: 'יח', dayOfweak: 2, events: [] },
            { date: 'יט', dayOfweak: 3, events: [] },
            { date: 'כ', dayOfweak: 4, events: [] },
            { date: 'כא', dayOfweak: 5, events: [] },
            { date: 'כב', dayOfweak: 6, events: [] },
            { date: 'כג', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כד', dayOfweak: 1, events: [] },
            { date: 'כה', dayOfweak: 2, events: [{ type: '🍩', text: 'חנוכה' }] },
            { date: 'כו', dayOfweak: 3, events: [{ type: '🍩', text: 'חנוכה' }] },
            { date: 'כז', dayOfweak: 4, events: [{ type: '🍩', text: 'חנוכה' }] },
            { date: 'כח', dayOfweak: 5, events: [{ type: '🍩', text: 'חנוכה' }] },
            { date: 'כט', dayOfweak: 6, events: [{ type: '🍩', text: 'חנוכה' }] },
            { date: 'ל', dayOfweak: 7, events: [{ type: '🍩', text: 'חנוכה' }, { type: "🌙", text: "ראש חודש טבת" }] },

          ]
        },


        {
          name: 'טבת',
          Days: [
            { date: 'א', dayOfweak: 1, events: [{ type: '🍩', text: 'חנוכה' }, { type: "🌙", text: "ראש חודש טבת" }] },
            { date: 'ב', dayOfweak: 2, events: [{ type: '🍩', text: 'חנוכה' }] },
            { date: 'ג', dayOfweak: 3, events: [] },
            { date: 'ד', dayOfweak: 4, events: [] },
            { date: 'ה', dayOfweak: 5, events: [] },
            { date: 'ו', dayOfweak: 6, events: [] },
            { date: 'ז', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'ח', dayOfweak: 1, events: [] },
            { date: 'ט', dayOfweak: 2, events: [] },
            { date: 'י', dayOfweak: 3, events: [{ type: '❌', text: 'צום עשרה בטבת' }] },
            { date: 'יא', dayOfweak: 4, events: [] },
            { date: 'יב', dayOfweak: 5, events: [] },
            { date: 'יג', dayOfweak: 6, events: [] },
            { date: 'יד', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'טו', dayOfweak: 1, events: [] },
            { date: 'טז', dayOfweak: 2, events: [] },
            { date: 'יז', dayOfweak: 3, events: [] },
            { date: 'יח', dayOfweak: 4, events: [] },
            { date: 'יט', dayOfweak: 5, events: [] },
            { date: 'כ', dayOfweak: 6, events: [] },
            { date: 'כא', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כב', dayOfweak: 1, events: [] },
            { date: 'כג', dayOfweak: 2, events: [] },
            { date: 'כד', dayOfweak: 3, events: [] },
            { date: 'כה', dayOfweak: 4, events: [] },
            { date: 'כו', dayOfweak: 5, events: [] },
            { date: 'כז', dayOfweak: 6, events: [] },
            { date: 'כח', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כט', dayOfweak: 1, events: [] },
          ]
        }, {
          name: 'שבט',
          Days: [
            { date: 'א', dayOfweak: 2, events: [{ type: "🌙", text: "ראש חודש שבט" }] },
            { date: 'ב', dayOfweak: 3, events: [] },
            { date: 'ג', dayOfweak: 4, events: [] },
            { date: 'ד', dayOfweak: 5, events: [] },
            { date: 'ה', dayOfweak: 6, events: [] },
            { date: 'ו', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'ז', dayOfweak: 1, events: [] },
            { date: 'ח', dayOfweak: 2, events: [] },
            { date: 'ט', dayOfweak: 3, events: [] },
            { date: 'י', dayOfweak: 4, events: [] },
            { date: 'יא', dayOfweak: 5, events: [] },
            { date: 'יב', dayOfweak: 6, events: [] },
            { date: 'יג', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'יד', dayOfweak: 1, events: [] },
            { date: 'טו', dayOfweak: 2, events: [{ type: '🧺', text: 'טו בשבט' }] },
            { date: 'טז', dayOfweak: 3, events: [] },
            { date: 'יז', dayOfweak: 4, events: [] },
            { date: 'יח', dayOfweak: 5, events: [] },
            { date: 'יט', dayOfweak: 6, events: [] },
            { date: 'כ', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כא', dayOfweak: 1, events: [] },
            { date: 'כב', dayOfweak: 2, events: [] },
            { date: 'כג', dayOfweak: 3, events: [] },
            { date: 'כד', dayOfweak: 4, events: [] },
            { date: 'כה', dayOfweak: 5, events: [] },
            { date: 'כו', dayOfweak: 6, events: [] },
            { date: 'כז', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כח', dayOfweak: 1, events: [] },
            { date: 'כט', dayOfweak: 2, events: [] },
            { date: 'ל', dayOfweak: 3, events: [{ type: "🌙", text: "ראש חודש אדר" }] },
          ]
        },


        {
          name: 'אדר',
          Days: [
            { date: 'א', dayOfweak: 4, events: [{ type: "🌙", text: "ראש חודש אדר" }] },
            { date: 'ב', dayOfweak: 5, events: [] },
            { date: 'ג', dayOfweak: 6, events: [] },
            { date: 'ד', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'ה', dayOfweak: 1, events: [] },
            { date: 'ו', dayOfweak: 2, events: [] },
            { date: 'ז', dayOfweak: 3, events: [] },
            { date: 'ח', dayOfweak: 4, events: [] },
            { date: 'ט', dayOfweak: 5, events: [] },
            { date: 'י', dayOfweak: 6, events: [] },
            { date: 'יא', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'יב', dayOfweak: 1, events: [] },
            { date: 'יג', dayOfweak: 2, events: [{ type: '🤡', text: 'פורים דפרזין' }] },
            { date: 'יד', dayOfweak: 3, events: [{ type: '🤡', text: 'פורים דמוקפין' }] },
            { date: 'טו', dayOfweak: 4, events: [] },
            { date: 'טז', dayOfweak: 5, events: [] },
            { date: 'יז', dayOfweak: 6, events: [] },
            { date: 'יח', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'יט', dayOfweak: 1, events: [] },
            { date: 'כ', dayOfweak: 2, events: [] },
            { date: 'כא', dayOfweak: 3, events: [] },
            { date: 'כב', dayOfweak: 4, events: [] },
            { date: 'כג', dayOfweak: 5, events: [] },
            { date: 'כד', dayOfweak: 6, events: [] },
            { date: 'כה', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כו', dayOfweak: 1, events: [] },
            { date: 'כז', dayOfweak: 2, events: [] },
            { date: 'כח', dayOfweak: 3, events: [] },
            { date: 'כט', dayOfweak: 4, events: [] },
          ]
        }, {
          name: 'ניסן',
          Days: [
            { date: 'א', dayOfweak: 5, events: [{ type: "🌙", text: "ראש חודש ניסן" }] },
            { date: 'ב', dayOfweak: 6, events: [] },
            { date: 'ג', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'ד', dayOfweak: 1, events: [] },
            { date: 'ה', dayOfweak: 2, events: [] },
            { date: 'ו', dayOfweak: 3, events: [] },
            { date: 'ז', dayOfweak: 4, events: [] },
            { date: 'ח', dayOfweak: 5, events: [] },
            { date: 'ט', dayOfweak: 6, events: [] },
            { date: 'י', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'יא', dayOfweak: 1, events: [] },
            { date: 'יב', dayOfweak: 2, events: [] },
            { date: 'יג', dayOfweak: 3, events: [] },
            { date: 'יד', dayOfweak: 4, events: [] },
            { date: 'טו', dayOfweak: 5, events: [{ type: '🍷', text: 'יום טוב פסח' }] },
            { date: 'טז', dayOfweak: 6, events: [{ type: '🍷', text: 'א דחול המועד' }] },
            { date: 'יז', dayOfweak: 7, events: [{ type: '🍷', text: 'ב דחול המועד' }] },
            { date: 'יח', dayOfweak: 1, events: [{ type: '🍷', text: 'ג דחול המועד' }] },
            { date: 'יט', dayOfweak: 2, events: [{ type: '🍷', text: 'ד דחול המועד' }] },
            { date: 'כ', dayOfweak: 3, events: [{ type: '🍷', text: 'ה דחול המועד' }] },
            { date: 'כא', dayOfweak: 4, events: [{ type: '🍷', text: 'שביעי של פסח' }] },
            { date: 'כב', dayOfweak: 5, events: [] },
            { date: 'כג', dayOfweak: 6, events: [] },
            { date: 'כד', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כה', dayOfweak: 1, events: [] },
            { date: 'כו', dayOfweak: 2, events: [] },
            { date: 'כז', dayOfweak: 3, events: [] },
            { date: 'כח', dayOfweak: 4, events: [] },
            { date: 'כט', dayOfweak: 5, events: [] },
            { date: 'ל', dayOfweak: 6, events: [{ type: "🌙", text: "ראש חודש אייר" }] },
          ]
        },


        {
          name: 'אייר',
          Days: [
            { date: 'א', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }, { type: "🌙", text: "ראש חודש אייר" }] },
            { date: 'ב', dayOfweak: 1, events: [] },
            { date: 'ג', dayOfweak: 2, events: [] },
            { date: 'ד', dayOfweak: 3, events: [] },
            { date: 'ה', dayOfweak: 4, events: [] },
            { date: 'ו', dayOfweak: 5, events: [] },
            { date: 'ז', dayOfweak: 6, events: [] },
            { date: 'ח', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'ט', dayOfweak: 1, events: [] },
            { date: 'י', dayOfweak: 2, events: [] },
            { date: 'יא', dayOfweak: 3, events: [] },
            { date: 'יב', dayOfweak: 4, events: [] },
            { date: 'יג', dayOfweak: 5, events: [] },
            { date: 'יד', dayOfweak: 6, events: [] },
            { date: 'טו', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'טז', dayOfweak: 1, events: [] },
            { date: 'יז', dayOfweak: 2, events: [] },
            { date: 'יח', dayOfweak: 3, events: [{ type: '🔥', text: 'לג בעומר' }] },
            { date: 'יט', dayOfweak: 4, events: [] },
            { date: 'כ', dayOfweak: 5, events: [] },
            { date: 'כא', dayOfweak: 6, events: [] },
            { date: 'כב', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כג', dayOfweak: 1, events: [] },
            { date: 'כד', dayOfweak: 2, events: [] },
            { date: 'כה', dayOfweak: 3, events: [] },
            { date: 'כו', dayOfweak: 4, events: [] },
            { date: 'כז', dayOfweak: 5, events: [] },
            { date: 'כח', dayOfweak: 6, events: [] },
            { date: 'כט', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
          ]
        }, {
          name: 'סיוון',
          Days: [
            { date: 'א', dayOfweak: 1, events: [{ type: "🌙", text: "ראש חודש סיון" }] },
            { date: 'ב', dayOfweak: 2, events: [] },
            { date: 'ג', dayOfweak: 3, events: [] },
            { date: 'ד', dayOfweak: 4, events: [] },
            { date: 'ה', dayOfweak: 5, events: [] },
            { date: 'ו', dayOfweak: 6, events: [{ type: '🍰', text: 'יום טוב שבועות' }] },
            { date: 'ז', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'ח', dayOfweak: 1, events: [] },
            { date: 'ט', dayOfweak: 2, events: [] },
            { date: 'י', dayOfweak: 3, events: [] },
            { date: 'יא', dayOfweak: 4, events: [] },
            { date: 'יב', dayOfweak: 5, events: [] },
            { date: 'יג', dayOfweak: 6, events: [] },
            { date: 'יד', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'טו', dayOfweak: 1, events: [] },
            { date: 'טז', dayOfweak: 2, events: [] },
            { date: 'יז', dayOfweak: 3, events: [] },
            { date: 'יח', dayOfweak: 4, events: [] },
            { date: 'יט', dayOfweak: 5, events: [] },
            { date: 'כ', dayOfweak: 6, events: [] },
            { date: 'כא', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כב', dayOfweak: 1, events: [] },
            { date: 'כג', dayOfweak: 2, events: [] },
            { date: 'כד', dayOfweak: 3, events: [] },
            { date: 'כה', dayOfweak: 4, events: [] },
            { date: 'כו', dayOfweak: 5, events: [] },
            { date: 'כז', dayOfweak: 6, events: [] },
            { date: 'כח', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כט', dayOfweak: 1, events: [] },
            { date: 'ל', dayOfweak: 2, events: [{ type: "🌙", text: "ראש חודש תמוז" }] },
          ]
        },


        {
          name: 'תמוז',
          Days: [
            { date: 'א', dayOfweak: 3, events: [{ type: "🌙", text: "ראש חודש תמוז" }] },
            { date: 'ב', dayOfweak: 4, events: [] },
            { date: 'ג', dayOfweak: 5, events: [] },
            { date: 'ד', dayOfweak: 6, events: [] },
            { date: 'ה', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'ו', dayOfweak: 1, events: [] },
            { date: 'ז', dayOfweak: 2, events: [] },
            { date: 'ח', dayOfweak: 3, events: [] },
            { date: 'ט', dayOfweak: 4, events: [] },
            { date: 'י', dayOfweak: 5, events: [] },
            { date: 'יא', dayOfweak: 6, events: [] },
            { date: 'יב', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'יג', dayOfweak: 1, events: [] },
            { date: 'יד', dayOfweak: 2, events: [] },
            { date: 'טו', dayOfweak: 3, events: [] },
            { date: 'טז', dayOfweak: 4, events: [] },
            { date: 'יז', dayOfweak: 5, events: [{ type: '❌', text: 'צום שבעה עשר בתמוז' }] },
            { date: 'יח', dayOfweak: 6, events: [] },
            { date: 'יט', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כ', dayOfweak: 1, events: [] },
            { date: 'כא', dayOfweak: 2, events: [] },
            { date: 'כב', dayOfweak: 3, events: [] },
            { date: 'כג', dayOfweak: 4, events: [] },
            { date: 'כד', dayOfweak: 5, events: [] },
            { date: 'כה', dayOfweak: 6, events: [] },
            { date: 'כו', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כז', dayOfweak: 1, events: [] },
            { date: 'כח', dayOfweak: 2, events: [] },
            { date: 'כט', dayOfweak: 3, events: [] },
          ]
        },
        {
          name: 'אב',
          Days: [
            { date: 'א', dayOfweak: 4, events: [{ type: "🌙", text: "ראש חודש אב" }] },
            { date: 'ב', dayOfweak: 5, events: [] },
            { date: 'ג', dayOfweak: 6, events: [] },
            { date: 'ד', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'ה', dayOfweak: 1, events: [] },
            { date: 'ו', dayOfweak: 2, events: [] },
            { date: 'ז', dayOfweak: 3, events: [] },
            { date: 'ח', dayOfweak: 4, events: [] },
            { date: 'ט', dayOfweak: 5, events: [{ type: '❌', text: 'צום תשעה באב' }] },
            { date: 'י', dayOfweak: 6, events: [] },
            { date: 'יא', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'יב', dayOfweak: 1, events: [] },
            { date: 'יג', dayOfweak: 2, events: [] },
            { date: 'יד', dayOfweak: 3, events: [] },
            { date: 'טו', dayOfweak: 4, events: [] },
            { date: 'טז', dayOfweak: 5, events: [] },
            { date: 'יז', dayOfweak: 6, events: [] },
            { date: 'יח', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'יט', dayOfweak: 1, events: [] },
            { date: 'כ', dayOfweak: 2, events: [] },
            { date: 'כא', dayOfweak: 3, events: [] },
            { date: 'כב', dayOfweak: 4, events: [] },
            { date: 'כג', dayOfweak: 5, events: [] },
            { date: 'כד', dayOfweak: 6, events: [] },
            { date: 'כה', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כו', dayOfweak: 1, events: [] },
            { date: 'כז', dayOfweak: 2, events: [] },
            { date: 'כח', dayOfweak: 3, events: [] },
            { date: 'כט', dayOfweak: 4, events: [] },
            { date: 'ל', dayOfweak: 5, events: [{ type: "🌙", text: "ראש חודש אלול" }] },
          ]
        },

        {
          name: 'אלול',
          Days: [
            { date: 'א', dayOfweak: 6, events: [{ type: "🌙", text: "ראש חודש אלול" }] },
            { date: 'ב', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'ג', dayOfweak: 1, events: [] },
            { date: 'ד', dayOfweak: 2, events: [] },
            { date: 'ה', dayOfweak: 3, events: [] },
            { date: 'ו', dayOfweak: 4, events: [] },
            { date: 'ז', dayOfweak: 5, events: [] },
            { date: 'ח', dayOfweak: 6, events: [] },
            { date: 'ט', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'י', dayOfweak: 1, events: [] },
            { date: 'יא', dayOfweak: 2, events: [] },
            { date: 'יב', dayOfweak: 3, events: [] },
            { date: 'יג', dayOfweak: 4, events: [] },
            { date: 'יד', dayOfweak: 5, events: [] },
            { date: 'טו', dayOfweak: 6, events: [] },
            { date: 'טז', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'יז', dayOfweak: 1, events: [] },
            { date: 'יח', dayOfweak: 2, events: [] },
            { date: 'יט', dayOfweak: 3, events: [] },
            { date: 'כ', dayOfweak: 4, events: [] },
            { date: 'כא', dayOfweak: 5, events: [] },
            { date: 'כב', dayOfweak: 6, events: [] },
            { date: 'כג', dayOfweak: 7, events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
            { date: 'כד', dayOfweak: 1, events: [] },
            { date: 'כה', dayOfweak: 2, events: [] },
            { date: 'כו', dayOfweak: 3, events: [] },
            { date: 'כז', dayOfweak: 4, events: [] },
            { date: 'כח', dayOfweak: 5, events: [] },
            { date: 'כט', dayOfweak: 6, events: [] },
          ]
        },
      ]
    }
  )

  return <>
   { !flag?
   <>
    <Form basicCalender={basicCalender} setName={setName} setColor={setColor} setLcolor={setLcolor} create={create}></Form>
    {/* <Get setFlag={setFlag} name={name} setName={setName} setBasicCalendar={setBasicCalender}></Get> */}
    <GetSelect setFlag={setFlag}setBasicCalendar={setBasicCalender}></GetSelect>
    </>
    :
    <>
      <section>
        <AddEvent basicCalender={basicCalender} setBasicCalender={setBasicCalender} name={name}></AddEvent>
      </section>
      <Calendar basicCalender={basicCalender}></Calendar>
    </>}
  </>
}