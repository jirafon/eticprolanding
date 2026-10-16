import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import BusinessContext from './BusinessContext';
jest.mock('react-i18next',()=>({useTranslation:()=>({i18n:{resolvedLanguage:'es'}})}));
test('calculates editable costs, invalid values and resets without duplicate hours',()=>{
 render(<React.StrictMode><BusinessContext/></React.StrictMode>);
 expect(document.getElementById('annual').textContent).toContain('9.600.000');
 fireEvent.change(screen.getByLabelText('Horas al mes por persona'),{target:{value:'0'}});
 fireEvent.input(screen.getByLabelText('Horas al mes por persona'));
 expect(document.getElementById('annual').textContent).toContain('960.000');
 fireEvent.input(screen.getByLabelText('Personas involucradas'),{target:{value:'-1'}});
 expect(document.getElementById('annual').textContent).toBe('—');
});
test('keeps complementary capabilities collapsed and removes broad offers',()=>{render(<BusinessContext/>);expect(screen.getByText('Explorar capacidades complementarias')).toBeTruthy();expect(document.querySelector('details').open).toBe(false);expect(document.getElementById('oferta')).toBeNull();});
